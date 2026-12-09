'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import FadeIn from '@/components/FadeIn'
import { RedesPie } from '@/components/redes/RedesPie'
import { BloquesSitio } from '@/components/portada/BloquesSitio'
import type { Sitio } from '@/lib/sitioTipos'

function redesDe(sitio: Sitio) {
  return {
    whatsappUrl: sitio.redes.whatsapp,
    instagramUrl: sitio.redes.instagram,
    facebookUrl: sitio.redes.facebook,
    tiktokUrl: sitio.redes.tiktok,
    redesActivas: sitio.redes.activas,
  }
}

const vehiculos = [
  { nombre: 'Toyota Hilux', precio: '$28.500.000', anio: '2023', km: '45.000 km' },
  { nombre: 'Fiat Cronos', precio: '$14.200.000', anio: '2024', km: '12.000 km' },
  { nombre: 'Volkswagen Amarok', precio: '$32.800.000', anio: '2022', km: '68.000 km' },
  { nombre: 'Chevrolet Onix', precio: '$16.900.000', anio: '2024', km: '8.000 km' },
]

export default function LandingCliente({ sitio }: { sitio: Sitio }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [autoSeleccionado, setAutoSeleccionado] = useState<number | null>(null)
  const [mostrarAlerta, setMostrarAlerta] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<'basica' | 'pro' | 'premium'>('pro')
  const [leadEnviado, setLeadEnviado] = useState(false)
  const [loadingOnboard, setLoadingOnboard] = useState(false)
  const [onboardError, setOnboardError] = useState<string | null>(null)
  const [leadForm, setLeadForm] = useState({
    concesionaria: '',
    nombre: '',
    email: '',
    telefono: '',
    password: '',
    autos: '11-30',
  })
  const [consultas, setConsultas] = useState(200)
  const [moneda, setMoneda] = useState<'ARS' | 'USD'>('ARS')
  const [anual, setAnual] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState<{ role: string; text: string }[]>([
    { role: 'bot', text: 'Hola! Soy la IA de Mimo Auto. Asi es como atendere a tus clientes. Escribeme que auto estas buscando.' },
  ])
  const [selectedPremiumTheme, setSelectedPremiumTheme] = useState<{ nombre: string; desc: string; claseFondo: string } | null>(null)
  const [immersivePreviewerOpen, setImmersivePreviewerOpen] = useState(false)
  const [panelUrl, setPanelUrl] = useState("https://panel006.rootneaz.com")

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hostname === "localhost") {
      setPanelUrl("http://localhost:3000")
    }
  }, [])

  const handleCotizar = (index: number) => {
    setAutoSeleccionado(index)
    setMostrarAlerta(true)
    setTimeout(() => setMostrarAlerta(false), 3500)
  }

  const openModalWithPlan = (plan: 'basica' | 'pro' | 'premium' = 'pro') => {
    setSelectedPlan(plan)
    setOnboardError(null)
    setModalOpen(true)
  }

  const openModal = () => openModalWithPlan('pro')
  const closeModal = () => {
    setModalOpen(false)
    setLeadEnviado(false)
    setOnboardError(null)
  }

  const handleSubmitOnboarding = async (e: React.FormEvent, paymentMode: 'trial' | 'mercadopago') => {
    e.preventDefault()
    setLoadingOnboard(true)
    setOnboardError(null)

    try {
      // 1. Registro del tenant en panel-006
      const generatedSlug = leadForm.concesionaria
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "") || `agencia-${Date.now()}`;

      const regRes = await fetch(`${panelUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: leadForm.email,
          password: leadForm.password || "AutoIA123!",
          businessName: leadForm.concesionaria,
          slug: generatedSlug,
          phone: leadForm.telefono,
          plan: selectedPlan,
        }),
      })

      const regData = await regRes.json()

      if (!regRes.ok || !regData.success) {
        throw new Error(regData.error || 'No se pudo crear la cuenta de la concesionaria')
      }

      const tenantId = regData.tenantId
      // Prueba de 7 días: la cuenta entra al panel sin pasar por el cobro.
      if (paymentMode === 'trial') {
        window.location.href = `${panelUrl}/login?registered=true&email=${encodeURIComponent(leadForm.email)}`
        return
      }
      const cleanRedirectUrl = (url?: string) => (url || '').replace(/\s+/g, '').trim();

      // 2. Generar checkout de pago con Mercado Pago
      const checkRes = await fetch(`${panelUrl}/api/subscriptions/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantId,
          planType: selectedPlan.toUpperCase(),
        }),
      })

      const checkData = await checkRes.json()

      if (checkData.success && checkData.initPoint) {
        window.location.href = cleanRedirectUrl(checkData.initPoint)
      } else if (checkData.message) {
        window.location.href = `${panelUrl}/dashboard/configuracion?welcome=true&email=${encodeURIComponent(leadForm.email)}`
      } else {
        throw new Error(checkData.error || 'Error al conectar con Mercado Pago')
      }

    } catch (err: any) {
      console.error('Error onboarding:', err)
      setOnboardError(err.message || 'Ocurrió un error inesperado')
    } finally {
      setLoadingOnboard(false)
    }
  }

  const handleSubmitLead = async (e: React.FormEvent) => {
    handleSubmitOnboarding(e, 'trial')
  }

  const horasAhorradas = Math.round((consultas * 15) / 60)
  const dolaresAhorrados = Math.round(horasAhorradas * 8)

  const respuestasBot: Record<string, string> = {
    default: 'Tenemos stock disponible! Te paso las opciones que tenemos. Tambien puedo cotizar tu auto usado en tiempo real.',
    auto: 'Excelente eleccion! La Toyota Hilux esta disponible desde $28.500.000. Queres que te agende una visita para verla?',
    precio: 'Los precios se actualizan en tiempo real conectados a MercadoLibre. Puedo cotizar cualquier modelo que te interese.',
    cita: 'Perfecto! Para agendar una visita, necesito tu nombre y telefono. Tambien podes llamar al 0800-AUTOIA.',
  }

  const handleChatSend = async () => {
    if (!chatInput.trim()) return
    const userMsg = chatInput.trim()
    setChatMessages((prev) => [...prev, { role: 'user', text: userMsg }])
    setChatInput('')
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...chatMessages, { role: 'user', text: userMsg }] }),
      })
      const data = await res.json()
      setChatMessages((prev) => [...prev, { role: 'bot', text: data.respuesta }])
    } catch {
      setChatMessages((prev) => [...prev, { role: 'bot', text: 'Disculpa, hubo un error. Intenta de nuevo o escribinos a servicios360corrientes05@gmail.com' }])
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-semibold text-[15px]">A</span>
              </div>
              <span className="text-[21px] font-semibold text-slate-900">AutoIA</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#como-funciona" className="text-[15px] text-slate-600 hover:text-slate-900 transition-colors duration-200">Como Funciona</a>
              <a href="#pricing" className="text-[15px] text-slate-600 hover:text-slate-900 transition-colors duration-200">Planes</a>
              <a href="/concesionarias/blog" className="text-[15px] text-slate-600 hover:text-slate-900 transition-colors duration-200">Blog</a>
              <a href="#demo" className="text-[15px] text-slate-600 hover:text-slate-900 transition-colors duration-200">Demo</a>
              
              {/* Acceso directo al Panel de Concesionarias */}
              <a
                href={`${panelUrl}/login`}
                target="_blank"
                rel="noreferrer"
                className="text-[15px] font-semibold text-blue-700 hover:text-blue-700 transition-colors flex items-center gap-1"
              >
                <span>Ingresar al Panel</span>
                <span className="text-[13px]">→</span>
              </a>

              <a href={`${panelUrl}/register`} className="px-5 py-2.5 bg-blue-600 text-white text-[15px] font-medium rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5">Empezar gratis</a>
            </div>

            <button
              className="md:hidden p-2 text-slate-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white">
            <div className="px-4 py-4 space-y-3">
              <a href="#como-funciona" className="block text-[15px] text-slate-600 hover:text-slate-900">Como Funciona</a>
              <a href="#demo" className="block text-[15px] text-slate-600 hover:text-slate-900">Demo</a>
              <a href="#pricing" className="block text-[15px] text-slate-600 hover:text-slate-900">Planes</a>
              <a href={`${panelUrl}/login`} target="_blank" rel="noreferrer" className="block text-[21px] font-semibold text-blue-700">Ingresar al Panel →</a>
              <a href={`${panelUrl}/register`} className="block w-full text-center px-5 py-2.5 bg-blue-600 text-white text-[15px] font-medium rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-700">Empezar gratis</a>
            </div>
          </div>
        )}
      </nav>

      {/* ===== HERO ===== */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Texto */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 text-[15px] font-medium rounded-full mb-6">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {sitio.encabezado.etiqueta}
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[28px] sm:text-[38px] lg:text-[38px] font-semibold text-slate-900 leading-[1.15] sm:leading-tight"
              >
                {sitio.encabezado.titulo}{' '}
                <span className="text-blue-700">{sitio.encabezado.tituloDestacado}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-5 sm:mt-6 text-[17px] sm:text-[21px] text-slate-600 leading-relaxed"
              >
                {sitio.encabezado.frase}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
              >
                <button
                  onClick={openModal}
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 text-center"
                >
                  {sitio.encabezado.botonTexto}
                </button>
                <a
                  href="#demo"
                  className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 transition-all duration-300 ease-in-out hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 text-center"
                >
                  Probar Panel Demo
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 text-[15px] text-slate-600"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="endl" />
                  </svg>
                  7 días gratis, sin tarjeta de credito
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="endl" />
                  </svg>
                  Soporte en espanol
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="endl" />
                  </svg>
                  Configuracion en 5 minutos
                </div>
              </motion.div>
            </div>

            {/* Video Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative bg-slate-100 rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-200">
                <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                  {/* Simulacion de interfaz */}
                  <div className="absolute inset-4 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="h-6 bg-slate-50 border-b border-slate-100 flex items-center gap-1.5 px-3">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="ml-3 text-[13px] text-slate-600 font-medium">Concesionarias</span>
                    </div>
                    <div className="p-3 space-y-2">
                      <div className="h-2 bg-slate-100 rounded-xl w-3/4"></div>
                      <div className="h-2 bg-slate-100 rounded-xl w-1/2"></div>
                      <div className="grid grid-cols-3 gap-2 mt-3">
                        <div className="h-12 bg-blue-50 rounded-xl"></div>
                        <div className="h-12 bg-green-50 rounded-xl"></div>
                        <div className="h-12 bg-purple-50 rounded-xl"></div>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-xl w-2/3 mt-2"></div>
                      <div className="h-2 bg-slate-100 rounded-xl w-1/3"></div>
                    </div>
                  </div>
                </div>

                {/* Boton Play flotante */}
                <button className="absolute inset-0 flex items-center justify-center group">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-xl shadow-blue-600/40 transition-all duration-300 group-hover:scale-110 group-hover:shadow-blue-600/60">
                    <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </button>

                {/* Badge */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-sm">
                  <span className="text-[13px] font-semibold text-slate-700">Ver demo de 30 segundos</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== COMO FUNCIONA ===== */}
      {/* ===== Lo que se edita desde la Torre: carrusel, tarjetas con foto y video ===== */}
      <BloquesSitio
        carrusel={sitio.carrusel as unknown as Record<string, string>}
        video={sitio.video as unknown as Record<string, string>}
        imagenes={sitio.imagenes as unknown as Record<string, string>}
        estilo={sitio.estilo as unknown as Record<string, string>}
      />

      <section id="como-funciona" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-10 sm:mb-16">
              <p className="text-[21px] font-semibold text-blue-700">Como Funciona</p>
              <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
                De la consulta a la venta en 4 pasos
              </h2>
              <p className="mt-4 text-[17px] sm:text-[21px] text-slate-600 max-w-2xl mx-auto">
                Nuestro sistema se encarga de todo: tu web, la cotizacion, el perfilado del cliente y la handoff a tu equipo.
              </p>
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Paso 1 */}
            <FadeIn delay={0}>
              <div className="bg-white rounded-2xl p-8 border border-slate-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl relative h-full">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-[15px]">1</span>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <h3 className="text-[21px] font-semibold text-slate-900 mb-2">{sitio.pasos.paso1Titulo}</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">
                  {sitio.pasos.paso1Texto}
                </p>
              </div>
            </FadeIn>

            {/* Paso 2 */}
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-2xl p-8 border border-slate-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl relative h-full">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-[15px]">2</span>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-green-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-[21px] font-semibold text-slate-900 mb-2">{sitio.pasos.paso2Titulo}</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">
                  {sitio.pasos.paso2Texto}
                </p>
              </div>
            </FadeIn>

            {/* Paso 3 */}
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl p-8 border border-slate-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl relative h-full">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-[15px]">3</span>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-emerald-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-[21px] font-semibold text-slate-900 mb-2">{sitio.pasos.paso3Titulo}</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">
                  {sitio.pasos.paso3Texto}
                </p>
              </div>
            </FadeIn>

            {/* Paso 4 */}
            <FadeIn delay={0.3}>
              <div className="bg-white rounded-2xl p-8 border border-slate-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl relative h-full">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-[15px]">4</span>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-[21px] font-semibold text-slate-900 mb-2">{sitio.pasos.paso4Titulo}</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">
                  {sitio.pasos.paso4Texto}
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Linea conectora entre pasos (solo desktop) */}
          <div className="hidden lg:block relative -mt-172 pointer-events-none">
            <svg className="w-full h-4 text-blue-200" viewBox="0 0 1000 20" preserveAspectRatio="none">
              <line x1="140" y1="10" x2="860" y2="10" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" />
            </svg>
          </div>
        </div>
      </section>

      {/* ===== PRUEBA SOCIAL ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[21px] font-semibold text-blue-700">Prueba Social</p>
            <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
              Concesionarias de todo el pais ya confian en nosotros.
            </h2>
          </div>

          {/* Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 mb-16">
            {['Autoland', 'MotorPlus', 'SurAuto', 'VentaDirecta', 'AutoSur'].map((marca) => (
              <div key={marca} className="flex items-center gap-2 grayscale opacity-50 hover:opacity-70 hover:grayscale-0 transition-all duration-300">
                <div className="w-8 h-8 bg-slate-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-semibold text-[13px]">{marca[0]}</span>
                </div>
                <span className="text-[21px] font-semibold text-slate-600">{marca}</span>
              </div>
            ))}
          </div>

          {/* Testimonios */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;Desde que usamos la IA para cotizar, cerramos un 30% mas rapido. Los clientes confian mas en los precios automaticos.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-700 font-semibold text-[13px]">ML</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Martin Lopez</p>
                  <p className="text-slate-600 text-[13px]">Concesionaria Lopez, Cordoba</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;El bot de WhatsApp nos atiende los fines de semana y feriados. No perdemos ni un lead. Es como tener un vendedor extra sin sueldo.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-800 font-semibold text-[13px]">GR</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Garcia & Rodriguez</p>
                  <p className="text-slate-600 text-[13px]">Automotora del Sur, Buenos Aires</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;Lo que mas nos gusta es la personalizacion. Nuestra web parece hecha a medida, pero fue todo automatico. Los clientes piensan que gastamos fortuna.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-semibold text-[13px]">CF</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Carlos Fernandez</p>
                  <p className="text-slate-600 text-[13px]">AutoCenter, Rosario</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DEMO INTERACTIVA ===== */}
      <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[21px] font-semibold text-blue-700">Demo en Vivo</p>
            <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
              Cotiza un vehiculo en un clic
            </h2>
            <p className="mt-4 text-[21px] text-slate-600 max-w-2xl mx-auto">
              Seleciona un auto y mira como el sistema genera la cotizacion instantaneamente conectado a MercadoLibre.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            {/* Simulador de telefono */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xl">
              {/* Barra superior simulada */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="text-[13px] text-slate-600 font-medium">AutoIA Cotizador</span>
              </div>

              {/* Header del cotizador */}
              <div className="bg-white rounded-xl p-4 mb-4 border border-slate-100">
                <h3 className="font-semibold text-slate-900 text-[15px]">Cotizacion Instantanea</h3>
                <p className="text-[13px] text-slate-600 mt-1">Precios conectados a MercadoLibre en tiempo real</p>
              </div>

              {/* Botones de autos */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                {vehiculos.map((auto, i) => (
                  <button
                    key={i}
                    onClick={() => handleCotizar(i)}
                    className={`p-3 rounded-xl border text-left transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md ${
                      autoSeleccionado === i
                        ? 'border-blue-600 bg-blue-50 shadow-md'
                        : 'border-slate-200 bg-white hover:border-blue-300'
                    }`}
                  >
                    <span className="text-[13px] font-semibold text-slate-900 block">{auto.nombre}</span>
                    <span className="text-[13px] text-slate-600">{auto.anio} - {auto.km}</span>
                  </button>
                ))}
              </div>

              {/* Resultado de cotizacion */}
              {autoSeleccionado !== null && (
                <div className="bg-white rounded-xl p-4 border border-slate-100 transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-semibold text-slate-600">Precio estimado</span>
                    <span className="text-[13px] text-green-800 bg-green-50 px-2 py-0.5 rounded-full font-medium">En tiempo real</span>
                  </div>
                  <p className="text-[28px] font-semibold text-slate-900">{vehiculos[autoSeleccionado].precio}</p>
                  <p className="text-[13px] text-slate-600 mt-1">{vehiculos[autoSeleccionado].nombre} - {vehiculos[autoSeleccionado].anio}</p>
                </div>
              )}

              {/* Alerta de exito */}
              {mostrarAlerta && (
                <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 transition-all duration-300 animate-pulse">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-green-800">Cotizacion generada.</p>
                    <p className="text-[13px] text-green-800">Lead enviado al panel de ventas.</p>
                  </div>
                </div>
              )}

              {!mostrarAlerta && autoSeleccionado === null && (
                <div className="mt-4 bg-slate-100 rounded-xl p-4 text-center">
                  <p className="text-[13px] text-slate-600">Selecciona un vehiculo para cotizar</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CALCULADORA ROI ===== */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[21px] font-semibold text-blue-700">Calculadora de Ahorro</p>
            <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
              Calcula cuanto tiempo y dinero ahorras
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10">
            {/* Slider */}
            <div className="mb-8 sm:mb-10">
              <div className="flex justify-between items-end mb-3">
                <label className="text-[15px] font-semibold text-slate-700">
                  Cuantas consultas recibes por mes?
                </label>
                <span className="text-[28px] font-semibold text-blue-700">{consultas}</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="10"
                value={consultas}
                onChange={(e) => setConsultas(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-xl appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between mt-2">
                <span className="text-[13px] text-slate-600">50</span>
                <span className="text-[13px] text-slate-600">1000</span>
              </div>
            </div>

            {/* Resultados */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-blue-50 rounded-xl p-5 sm:p-6 text-center transition-all duration-300">
                <p className="text-[15px] text-blue-700 font-medium mb-1">{sitio.numeros.horasTitulo}</p>
                <p className="text-[28px] sm:text-[28px] font-semibold text-blue-700 transition-all duration-300">{horasAhorradas}</p>
                <p className="text-[13px] text-slate-600 mt-2">{sitio.numeros.horasPie}</p>
              </div>
              <div className="bg-emerald-50 rounded-xl p-5 sm:p-6 text-center transition-all duration-300">
                <p className="text-[15px] text-emerald-800 font-medium mb-1">{sitio.numeros.dolaresTitulo}</p>
                <p className="text-[28px] sm:text-[28px] font-semibold text-emerald-800 transition-all duration-300">${dolaresAhorrados}</p>
                <p className="text-[13px] text-slate-600 mt-2">{sitio.numeros.dolaresPie}</p>
              </div>
            </div>

            <p className="mt-6 text-center text-[15px] text-slate-600">
              Nuestro Bot de IA te ahorrara aproximadamente{' '}
              <span className="font-semibold text-slate-700">{horasAhorradas} horas</span> de trabajo al mes, que equivalen a{' '}
              <span className="font-semibold text-slate-700">${dolaresAhorrados} USD</span> en sueldo de atencion administrativa.
            </p>
          </div>
        </div>
      </section>

      {/* ===== TU CONCESIONARIA, TU ESTILO ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[21px] font-semibold text-blue-700">Personalizacion</p>
            <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
              Tu Concesionaria, Tu Estilo
            </h2>
            <p className="mt-4 text-[21px] text-slate-600 max-w-2xl mx-auto">
              Elegis diseno, colores, logo y reglas comerciales. La pagina y el cotizador se adaptan a la identidad de tu agencia con un solo clic, sin tocar codigo.
            </p>
          </div>

          {/* Estilos de Pagina */}
          {/* Catálogo Premium (13 Estilos) */}
          <div className="mb-20" id="estilos">
            <div className="text-center mb-10">
              <h3 className="text-[28px] font-semibold text-slate-900 tracking-normal">Catálogo de Arquitecturas Premium</h3>
              <p className="mt-4 text-[21px] text-slate-600 max-w-2xl mx-auto">Nuestras 13 plantillas diseñadas con las últimas tendencias de UI/UX (Awwwards 2024).</p>
            </div>
            
            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
              
              {/* 1. Ferrari */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Ferrari', desc: 'Hyper-Sport Premium, agresivo, tonos rojos.', claseFondo: 'bg-[#0a0a0a]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-2 bg-[#0a0a0a] rounded-3xl overflow-hidden cursor-pointer relative group border border-white/10 shadow-2xl h-64 flex flex-col justify-end p-6"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <h4 className="text-[28px] font-semibold text-white tracking-normal uppercase relative z-10">Ferrari</h4>
                <p className="text-[15px] text-gray-300 mt-1 relative z-10">Hyper-Sport Premium</p>
              </motion.div>

              {/* 2. Apple */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Apple', desc: 'Minimalismo puro, bordes redondeados y desenfoques.', claseFondo: 'bg-white' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-white/90 backdrop-blur-xl rounded-3xl overflow-hidden cursor-pointer group border border-gray-200/50 shadow-sm h-64 p-6 flex flex-col justify-end"
              >
                <h4 className="text-[28px] font-semibold text-gray-900 tracking-normal relative z-10">Apple</h4>
                <p className="text-[15px] text-gray-700 mt-1 relative z-10">Glassmorphism Minimalista</p>
              </motion.div>

              {/* 3. Airbnb */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Airbnb', desc: 'Acogedor, tipografías serif, fotografía protagonista.', claseFondo: 'bg-[#fafafa]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-[#fafafa] rounded-3xl overflow-hidden cursor-pointer group border border-gray-200 shadow-sm h-64 p-6 flex flex-col justify-end"
              >
                <h4 className="text-[28px] font-medium text-gray-900 relative z-10">Airbnb</h4>
                <p className="text-[15px] text-gray-600 mt-1 relative z-10">Editorial Hospitality</p>
              </motion.div>

              {/* 4. Tesla */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Tesla', desc: 'Cyber-tech, interfaces futuristas oscuras.', claseFondo: 'bg-[#111111]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-4 bg-[#111111] rounded-3xl overflow-hidden cursor-pointer group border border-[#222] shadow-[0_0_15px_rgba(255,255,255,0.05)] h-64 p-6 flex flex-col justify-end"
              >
                <h4 className="text-[28px] font-normal text-gray-200 tracking-normalst uppercase relative z-10">Tesla</h4>
                <p className="text-[15px] text-gray-300 mt-1 relative z-10">Cyber-Tech Oscuro</p>
              </motion.div>

              {/* 5. Visionary (Ocupa 2 columnas) */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Visionary', desc: 'Minimalismo oscuro extremo, tipografía gigante. Inspirado en Tesla.', claseFondo: 'bg-[#0a0a0a]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-2 bg-[#0a0a0a] rounded-3xl overflow-hidden cursor-pointer relative group border border-white/10 shadow-2xl h-64 flex flex-col justify-between p-6"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="w-full flex justify-between items-center border-b border-white/10 pb-2">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500"></div><div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div><div className="w-2.5 h-2.5 rounded-full bg-green-500"></div></div>
                  <div className="h-2 w-16 bg-white/20 rounded-full"></div>
                </div>
                <div className="mt-auto">
                  <h4 className="text-[28px] font-semibold text-white tracking-normal">VISIONARY</h4>
                  <p className="text-[15px] text-gray-300 mt-1">Estilo Tesla. Puro minimalismo oscuro.</p>
                </div>
              </motion.div>

              {/* 6. Bento Dealer */}
              <motion.div 
                whileHover={{ y: -5 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Bento Dealer', desc: 'Cuadrículas perfectas y bordes muy redondeados. Estilo Apple.', claseFondo: 'bg-gray-100' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-gray-100 rounded-3xl overflow-hidden cursor-pointer group border border-gray-200 shadow-md h-64 p-5 flex flex-col gap-3"
              >
                <div className="flex gap-3 h-1/2">
                   <div className="bg-white rounded-xl w-1/2 shadow-sm border border-gray-100 flex items-center justify-center"><div className="w-8 h-8 rounded-full bg-blue-100"></div></div>
                   <div className="bg-white rounded-xl w-1/2 shadow-sm border border-gray-100"></div>
                </div>
                <div className="bg-white rounded-xl h-1/2 shadow-sm border border-gray-100 p-3 flex flex-col justify-end">
                  <h4 className="font-semibold text-gray-900">Bento Dealer</h4>
                  <p className="text-[13px] text-gray-700">Apple-esque layout</p>
                </div>
              </motion.div>

              {/* 7. Speedway */}
              <motion.div 
                whileHover={{ rotate: 1, scale: 1.05 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Speedway', desc: 'Colores flúor y tipografía en movimiento para autos deportivos.', claseFondo: 'bg-black' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-black rounded-3xl overflow-hidden cursor-pointer group border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.15)] h-64 p-6 relative"
              >
                <h4 className="text-[28px] font-semibold text-emerald-400 italic group-hover:translate-x-2 transition-transform">SPEED</h4>
                <div className="mt-auto pt-3 text-[13px] text-green-300">CYBERPUNK // KINETIC</div>
              </motion.div>

              {/* 8. Heritage */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Heritage', desc: 'Clásico, elegante, tonos crema y serif para autos de alta gama.', claseFondo: 'bg-[#F9F6F0]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-1 bg-[#F9F6F0] rounded-3xl cursor-pointer border border-[#E8E1D5] shadow-sm h-64 p-6 flex flex-col items-center justify-center text-center"
              >
                <div className="w-12 h-12 border border-amber-700/30 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-700/5 transition-colors">
                  <div className="w-1 h-6 bg-amber-700/50 rotate-45"></div>
                </div>
                <h4 className="text-[21px] text-[#2C3E50]">Heritage</h4>
                <p className="text-[13px] text-[#4B5563] mt-2 italic">Luxury & Classic Cars</p>
              </motion.div>

              {/* 9. Urban Flow */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Urban Flow', desc: 'Neomorfismo. Elementos extruidos y sombras direccionales.', claseFondo: 'bg-[#e0e5ec]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-[#e0e5ec] rounded-3xl cursor-pointer h-64 p-6 flex flex-col justify-center items-center"
                style={{ boxShadow: "9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255, 0.5)" }}
              >
                <div className="w-16 h-16 rounded-2xl mb-4 flex items-center justify-center" style={{ boxShadow: "inset 6px 6px 10px 0 rgba(163,177,198, 0.7), inset -6px -6px 10px 0 rgba(255,255,255, 0.8)" }}>
                  <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                </div>
                <h4 className="font-semibold text-gray-700">Urban Flow</h4>
                <p className="text-[13px] text-gray-700">Neomorfismo Puro</p>
              </motion.div>

              {/* 10. Trust & Go */}
              <motion.div 
                whileHover={{ y: -5 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Trust & Go', desc: 'Azul corporativo, insignias de garantía, máxima confianza.', claseFondo: 'bg-blue-900' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 bg-blue-900 rounded-3xl cursor-pointer h-64 p-8 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="flex items-center gap-3 mb-6">
                  <svg className="w-8 h-8 text-blue-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  <span className="text-white text-[13px] font-semibold">Certificados</span>
                </div>
                <h4 className="text-[28px] font-semibold text-white">Trust & Go</h4>
                <div className="h-1 w-12 bg-blue-400 mt-4 rounded-full"></div>
              </motion.div>

              {/* 11. Flash Promo */}
              <motion.div 
                whileHover={{ scale: 1.03 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Flash Promo', desc: 'Rojos agresivos, urgencia, ideal para ferias de usados.', claseFondo: 'bg-red-600' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-red-600 rounded-3xl cursor-pointer h-64 overflow-hidden relative"
              >
                <div className="absolute top-4 right-4 bg-yellow-400 text-red-900 font-semibold text-[15px] px-4 py-1 rounded-full">Outlet</div>
                <div className="p-6 h-full flex flex-col justify-end">
                  <h4 className="text-[28px] font-semibold text-white italic">FLASH</h4>
                  <h4 className="text-[28px] font-semibold text-white italic">PROMO</h4>
                </div>
              </motion.div>

              {/* 12. Glass Gallery */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Glass Gallery', desc: 'Backdrop blur extremo sobre fondos fotográficos gigantes.', claseFondo: 'bg-gradient-to-br from-indigo-500 to-purple-600' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl cursor-pointer h-64 p-4 relative group"
              >
                <div className="w-full h-full bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 flex flex-col justify-between group-hover:bg-white/20 transition-colors">
                  <div className="flex gap-2">
                    <div className="w-16 h-2 bg-white/30 rounded-full"></div>
                    <div className="w-8 h-2 bg-white/20 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-[28px] font-normal text-slate-900">Glass Gallery</h4>
                    <p className="text-[15px] text-indigo-700 mt-1">Glassmorphism elegante</p>
                  </div>
                </div>
              </motion.div>

              {/* 13. Eco Drive */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Eco Drive', desc: 'Tonos esmeralda, líneas orgánicas, para híbridos y eléctricos.', claseFondo: 'bg-emerald-50' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-emerald-50 rounded-3xl cursor-pointer h-64 p-6 border border-emerald-100 flex flex-col items-center justify-center relative overflow-hidden group"
              >
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-emerald-200/50 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                <svg className="w-12 h-12 text-emerald-800 mb-3 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <h4 className="w-full text-center font-semibold text-emerald-900 relative z-10">Eco Drive</h4>
                <p className="w-full text-center text-[13px] text-emerald-800 mt-1 relative z-10">Flujo Orgánico</p>
              </motion.div>

            </div>
          </div>

          {/* Estilos de Cotizador */}
          <div>
            <h3 className="text-[21px] font-semibold text-slate-900 mb-6 text-center">Estilos de Cotizador</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {/* Integrado */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-900 text-[15px] mb-1">Cotizador Integrado</h4>
                <p className="text-[13px] text-slate-600">Se muestra completo dentro de la pagina, como una seccion mas del sitio.</p>
              </div>

              {/* Flotante */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-emerald-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-900 text-[15px] mb-1">Cotizador Flotante</h4>
                <p className="text-[13px] text-slate-600">Aparece como burbuja animada en la esquina, siempre accesible.</p>
              </div>

              {/* Tablero */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-900 text-[15px] mb-1">Cotizador Tablero</h4>
                <p className="text-[13px] text-slate-600">Vista tipo dashboard con graficos y metricas de cotizacion.</p>
              </div>

              {/* Ruta */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-900 text-[15px] mb-1">Cotizador Ruta</h4>
                <p className="text-[13px] text-slate-600">Paso a paso guiado, ideal para clientes que cotizan por primera vez.</p>
              </div>

              {/* Ficha */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-900 text-[15px] mb-1">Cotizador Ficha</h4>
                <p className="text-[13px] text-slate-600">Formato tipo ficha tecnica con todos los detalles del vehiculo.</p>
              </div>

              {/* Salon */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-900 text-[15px] mb-1">Cotizador Salon</h4>
                <p className="text-[13px] text-slate-600">Galeria interactiva tipo showroom, para mostrar el vehiculo en detail.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTEGRACIONES ===== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-100">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[15px] font-semibold text-slate-600 mb-6">
            Integrado con las herramientas que ya usas
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-16">
            {/* MercadoLibre */}
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg bg-white p-1">
                <img src="/concesionarias/logos/mercadolibre.svg" alt="MercadoLibre" className="w-10 h-10 object-contain" />
              </div>
              <span className="text-[21px] font-semibold text-slate-600 group-hover:text-slate-600 transition-colors duration-200">MercadoLibre</span>
            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg bg-white p-1">
                <img src="/concesionarias/logos/whatsapp.svg" alt="WhatsApp" className="w-10 h-10 object-contain" />
              </div>
              <span className="text-[21px] font-semibold text-slate-600 group-hover:text-slate-600 transition-colors duration-200">WhatsApp</span>
            </div>

            {/* OpenAI */}
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg bg-white p-1">
                <img src="/concesionarias/logos/openai.svg" alt="OpenAI" className="w-10 h-10 object-contain" />
              </div>
              <span className="text-[21px] font-semibold text-slate-600 group-hover:text-slate-600 transition-colors duration-200">OpenAI</span>
            </div>

            {/* Supabase */}
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg bg-white p-1">
                <img src="/concesionarias/logos/supabase.svg" alt="Supabase" className="w-10 h-10 object-contain" />
              </div>
              <span className="text-[21px] font-semibold text-slate-600 group-hover:text-slate-600 transition-colors duration-200">Supabase</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRECIOS ===== */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-8">
              <p className="text-[21px] font-semibold text-blue-700">Planes</p>
              <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
                Elige el plan para tu concesionaria
              </h2>
              <p className="mt-4 text-[21px] text-slate-600 max-w-2xl mx-auto">
                Elegí el plan ideal para escalar las ventas de tu concesionaria.
              </p>
            </div>
          </FadeIn>

          {/* Toggle Moneda */}
          <FadeIn delay={0.1}>
            <div className="flex justify-center mb-12">
              <div className="bg-white rounded-full p-1 border border-slate-200 shadow-sm inline-flex">
                <button
                  onClick={() => setMoneda('ARS')}
                  className={`px-5 py-2 rounded-full text-[15px] font-semibold transition-all duration-300 ${
                    moneda === 'ARS'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-700'
                  }`}
                >
                  ARS (Pesos)
                </button>
                <button
                  onClick={() => setMoneda('USD')}
                  className={`px-5 py-2 rounded-full text-[15px] font-semibold transition-all duration-300 ${
                    moneda === 'USD'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-700'
                  }`}
                >
                  USD (Dolares)
                </button>
              </div>
            </div>
          </FadeIn>

          {/* Toggle Anual/Mensual */}
          <FadeIn delay={0.15}>
            <div className="flex justify-center mb-12">
              <div className="bg-white rounded-full p-1 border border-slate-200 shadow-sm inline-flex items-center gap-1">
                <button
                  onClick={() => setAnual(false)}
                  className={`px-5 py-2 rounded-full text-[15px] font-semibold transition-all duration-300 ${
                    !anual
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-700'
                  }`}
                >
                  Mensual
                </button>
                <button
                  onClick={() => setAnual(true)}
                  className={`px-5 py-2 rounded-full text-[15px] font-semibold transition-all duration-300 flex items-center gap-2 ${
                    anual
                      ? 'bg-emerald-500 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-700'
                  }`}
                >
                  Anual
                  <span className={`text-[13px] font-semibold px-1.5 py-0.5 rounded-full ${
                    anual ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    -20%
                  </span>
                </button>
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Plan Gratis: es la entrada de todos, 7 días sin tarjeta */}
            <FadeIn delay={0}>
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-emerald-300 relative transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl h-full">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-emerald-600 text-white text-[13px] font-semibold rounded-full whitespace-nowrap">
                7 días sin tarjeta
              </div>
              <div className="mb-6">
                <h3 className="text-[21px] font-semibold text-slate-900">Gratis</h3>
                <p className="text-slate-600 text-[15px] mt-1">Para probar el panel completo</p>
              </div>
              <div className="mb-6">
                <span className="text-[38px] font-semibold text-slate-900">$0</span>
                <span className="text-slate-600 text-[15px]">/7 días</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3 text-[15px] text-slate-600"><svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg><span>1 usuario</span></li>
                <li className="flex items-start gap-3 text-[15px] text-slate-600"><svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg><span>Hasta 2.000 vehículos en el stock</span></li>
                <li className="flex items-start gap-3 text-[15px] text-slate-600"><svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg><span>20 créditos de marketing</span></li>
                <li className="flex items-start gap-3 text-[15px] text-slate-600"><svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg><span>Se termina solo a los 7 días</span></li>
              </ul>
              <a
                href={`${panelUrl}/register`}
                className="block text-center w-full py-3 px-6 bg-emerald-600 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out hover:bg-emerald-700 hover:shadow-lg hover:-translate-y-0.5"
              >
                Empezar gratis
              </a>
            </div>
            </FadeIn>

            {/* Plan Basica */}
            <FadeIn delay={0}>
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl h-full">
              <div className="mb-6">
                <h3 className="text-[21px] font-semibold text-slate-900">Básico</h3>
                <p className="text-slate-600 text-[15px] mt-1">Panel de control y gestion de stock</p>
              </div>
              <div className="mb-6">
                {anual ? (
                  <>
                    <span className="text-[38px] font-semibold text-slate-900">
                      {moneda === 'ARS' ? `$${(100 * 0.80).toLocaleString('es-AR')}` : `$${(100 * 0.80).toFixed(0)}`}
                    </span>
                    <span className="text-slate-600 text-[15px]">/{moneda === 'ARS' ? 'mes' : 'mo'}</span>
                    <span className="ml-2 text-[13px] text-slate-600 line-through">
                      {moneda === 'ARS' ? '$100' : '$100'}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[38px] font-semibold text-slate-900">{moneda === 'ARS' ? '$100' : '$100'}</span>
                    <span className="text-slate-600 text-[15px]">/{moneda === 'ARS' ? 'mes' : 'mo'}</span>
                  </>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Panel de control completo
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Gestion de stock (hasta 50 autos)
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Web propia con tu branding
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Soporte por email
                </li>
              </ul>
              <a
                href={`${panelUrl}/register?plan=basica`}
                className="block text-center w-full py-3 px-6 border border-slate-200 text-slate-700 font-semibold rounded-xl transition-all duration-300 ease-in-out hover:border-blue-600 hover:text-blue-700 hover:shadow-md"
              >
                Empezar con Básico
              </a>
            </div>
            </FadeIn>

            {/* Plan Pro - Destacado */}
            <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-8 border-2 border-blue-600 shadow-xl shadow-blue-500/10 relative transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl h-full">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-[13px] font-semibold rounded-full">
                Mas Popular
              </div>
              <div className="mb-6">
                <h3 className="text-[21px] font-semibold text-slate-900">Pro</h3>
                <p className="text-slate-600 text-[15px] mt-1">Panel + Cotizador MercadoLibre</p>
              </div>
              <div className="mb-6">
                {anual ? (
                  <>
                    <span className="text-[38px] font-semibold text-slate-900">
                      {moneda === 'ARS' ? `$${(105 * 0.80).toLocaleString('es-AR')}` : `$${(105 * 0.80).toFixed(0)}`}
                    </span>
                    <span className="text-slate-600 text-[15px]">/{moneda === 'ARS' ? 'mes' : 'mo'}</span>
                    <span className="ml-2 text-[13px] text-slate-600 line-through">
                      {moneda === 'ARS' ? '$105' : '$105'}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[38px] font-semibold text-slate-900">{moneda === 'ARS' ? '$105' : '$105'}</span>
                    <span className="text-slate-600 text-[15px]">/{moneda === 'ARS' ? 'mes' : 'mo'}</span>
                  </>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  <span className="font-medium text-slate-900">Todo lo del Plan Básico</span>
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  <span className="font-medium text-blue-700">Cotizador MercadoLibre en tiempo real</span>
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Stock ilimitado
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  CRM avanzado con seguimiento
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Soporte prioritario
                </li>
              </ul>
              <a
                href={`${panelUrl}/register?plan=pro`}
                className="block text-center w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
              >
                Empezar con Pro
              </a>
            </div>
            </FadeIn>

            {/* Plan Premium IA */}
            <FadeIn delay={0.2}>
            <div className="bg-white rounded-2xl p-8 border border-slate-200 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl h-full">
              <div className="mb-6">
                <h3 className="text-[21px] font-semibold text-slate-900">Premium</h3>
                <p className="text-slate-600 text-[15px] mt-1">Panel + Cotizador + Bot WhatsApp</p>
              </div>
              <div className="mb-6">
                {anual ? (
                  <>
                    <span className="text-[38px] font-semibold text-slate-900">
                      {moneda === 'ARS' ? `$${(110 * 0.80).toLocaleString('es-AR')}` : `$${(110 * 0.80).toFixed(0)}`}
                    </span>
                    <span className="text-slate-600 text-[15px]">/{moneda === 'ARS' ? 'mes' : 'mo'}</span>
                    <span className="ml-2 text-[13px] text-slate-600 line-through">
                      {moneda === 'ARS' ? '$110' : '$110'}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[38px] font-semibold text-slate-900">{moneda === 'ARS' ? '$110' : '$110'}</span>
                    <span className="text-slate-600 text-[15px]">/{moneda === 'ARS' ? 'mes' : 'mo'}</span>
                  </>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  <span className="font-medium text-slate-900">Todo lo del Plan Pro</span>
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  <span className="font-medium text-emerald-800">Bot WhatsApp 24/7 con IA</span>
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Perfilado automatico de clientes
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Agenda automatica de citas
                </li>
                <li className="flex items-center gap-3 text-[15px] text-slate-600">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Account manager dedicado
                </li>
              </ul>
              <a
                href={`${panelUrl}/register?plan=premium`}
                className="block text-center w-full py-3 px-6 border border-slate-200 text-slate-700 font-semibold rounded-xl transition-all duration-300 ease-in-out hover:border-blue-600 hover:text-blue-700 hover:shadow-md"
              >
                Empezar con Premium
              </a>
            </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[21px] font-semibold text-blue-700">Preguntas Frecuentes</p>
            <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
              Resolvemos tus dudas
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Necesito saber de programacion?',
                a: 'Cero. Entregamos todo funcionando, solo cargas tus autos y listo. No necesitas conocimientos tecnicos para usar la plataforma.',
              },
              {
                q: 'Puedo usar mi propio dominio (ej: miauto.com)?',
                a: 'Si, te ayudamos a vincular tu dominio propio o te prestamos uno nuestro gratis. El proceso toma menos de 24 horas.',
              },
              {
                q: 'De donde salen los precios del cotizador?',
                a: 'La IA toma de referencia los valores en tiempo real de MercadoLibre, pero vos aplicas tu propio margen. Los precios se actualizan automaticamente cada hora.',
              },
              {
                q: 'Cuanto tiempo tarda la instalacion?',
                a: 'El setup basico esta listo en 5 minutos. Si queres personalizacion avanzada (dominio propio, branding completo), tardamos entre 24 y 48 horas habiles.',
              },
              {
                q: 'Hay limite de autos en stock?',
                a: 'El plan Basica permite hasta 50 autos. Los planes Pro y Premium IA tienen stock ilimitado, podes cargar todos los vehiculos que quieras.',
              },
              {
                q: 'Que soporte tecnico ofrecen?',
                a: 'Todos los planes incluyen soporte por email. El plan Pro tiene soporte prioritario con respuesta en menos de 2 horas. El plan Premium incluye un account manager dedicado.',
              },
              {
                q: 'Cuales son los medios de pago?',
                a: 'Aceptamos tarjeta de credito, debito, transferencia bancaria y Mercado Pago. Los planes anuales tambien aceptan pago en cuotas sin interes.',
              },
              {
                q: 'Que pasa si cancelo mi suscripcion?',
                a: 'Podes cancelar en cualquier momento sin penalidades. Tus datos se mantienen durante 30 dias por si queres volver. Despues de ese periodo, se eliminan por completo.',
              },
              {
                q: 'Estan vinculados con AFIP?',
                a: 'No, somos una plataforma de gestion y marketing. No realizamos facturacion ni declaraciones juradas. Vos seguis facturando con tu contador como siempre.',
              },
              {
                q: 'Mis datos y los de mis clientes estan seguros?',
                a: 'Si. Usamos encriptacion de extremo a extremo, servidores en Argentina y cumplimos con la Ley de Proteccion de Datos Personales (Ley 25.326). Tus datos nunca se comparten con terceros.',
              },
              {
                q: 'Cómo es el proceso de contratación?',
                a: 'Elegís tu plan, completás los datos de tu concesionaria y activás tu suscripción mediante Mercado Pago. El acceso a tu panel es inmediato.',
              },
              {
                q: 'El Bot de WhatsApp funciona 24/7?',
                a: 'Si, el Bot atiende automaticamente las 24 horas, los 7 dias de la semana, incluyendo feriados. Nunca perdes un lead por no estar disponible.',
              },
              {
                q: 'Puedo personalizar las respuestas del Bot?',
                a: 'Totalmente. Podes configurar el tono de voz, las respuestas frecuentes, las reglas de negocio y hasta bloquear preguntas que no quieras que el Bot responda.',
              },
              {
                q: 'Funciona en celulares?',
                a: 'Si, toda la plataforma esta optimizada para celulares. La web, el cotizador y el panel de administracion funcionan perfecto en cualquier dispositivo.',
              },
              {
                q: 'Puedo conectarme con mi sistema actual?',
                a: 'Tenemos integraciones con los principales CRM del mercado automotor. Si usas un sistema custom, podemos evaluar una integracion a medida.',
              },
            ].map((item, i) => (
              <details key={i} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden group">
                <summary className="px-6 py-4 cursor-pointer font-semibold text-slate-900 text-[15px] flex items-center justify-between hover:text-blue-700 transition-colors duration-200 list-none">
                  {item.q}
                  <svg className="w-5 h-5 text-slate-600 group-open:rotate-180 transition-transform duration-200 flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-4 text-slate-600 text-[15px] leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <FadeIn>
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-[28px] sm:text-[28px] font-semibold text-white leading-tight">
              Tu competencia ya esta cotizando con Inteligencia Artificial.
              <br />
              <span className="text-white">Que esperas?</span>
            </h2>
            <div className="mt-8 sm:mt-10">
              <button
                onClick={openModal}
                className="w-full sm:w-auto inline-block px-10 py-4 bg-white text-blue-700 font-semibold rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-50 hover:shadow-xl hover:-translate-y-0.5"
              >
                Elegir Plan
              </button>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ===== RECURSOS / BLOG ===== */}
      <FadeIn>
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <p className="text-[21px] font-semibold text-blue-700">Recursos</p>
              <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
                Recursos para Concesionarias
              </h2>
              <p className="mt-4 text-[17px] sm:text-[21px] text-slate-600 max-w-2xl mx-auto">
                Articulos y guias para que tu concesionaria venda mas y mejor.
              </p>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Artículo 1 - WhatsApp */}
            <a href="/concesionarias/blog/ventas-whatsapp-30" className="group block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-52 bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-400 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
                    <circle cx="350" cy="50" r="120" fill="white" />
                    <circle cx="50" cy="180" r="80" fill="white" />
                  </svg>
                </div>
                <div className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-[13px] font-semibold text-white">Guia</span>
                </div>
                <div className="absolute bottom-4 right-4 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-emerald-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[13px] font-semibold rounded-xl">WhatsApp</span>
                  <span className="text-[17px] text-slate-600">5 min de lectura</span>
                </div>
                <h3 className="text-[21px] font-semibold text-slate-900 group-hover:text-blue-700 transition-colors duration-300 leading-snug">
                  Como aumentar un 30% tus ventas usando WhatsApp
                </h3>
                <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                  Descubri como las concesionarias estan usando WhatsApp para cerrar mas ventas automaticamente y sin perder leads.
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center">
                      <span className="text-emerald-700 text-[13px] font-semibold">D</span>
                    </div>
                    <span className="text-[13px] text-slate-600">Daniel AutoIA</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[15px] font-semibold text-blue-700 group-hover:gap-2 transition-all duration-300">
                    Leer
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>

            {/* Artículo 2 - Tasación */}
            <a href="/concesionarias/blog/guia-tasacion-2026" className="group block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-52 bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-400 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
                    <rect x="280" y="-20" width="160" height="160" rx="20" fill="white" transform="rotate(15 280 -20)" />
                    <rect x="-40" y="120" width="100" height="100" rx="10" fill="white" />
                  </svg>
                </div>
                <div className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-[13px] font-semibold text-white">Guia</span>
                </div>
                <div className="absolute bottom-4 right-4 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-[13px] font-semibold rounded-xl">Tasacion</span>
                  <span className="text-[17px] text-slate-600">7 min de lectura</span>
                </div>
                <h3 className="text-[21px] font-semibold text-slate-900 group-hover:text-blue-700 transition-colors duration-300 leading-snug">
                  La guia definitiva para tasar autos en 2026
                </h3>
                <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                  Metodologias, herramientas y errores comunes al tasar vehiculos usados. Todo lo que necesitas saber en un solo lugar.
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-700 text-[13px] font-semibold">D</span>
                    </div>
                    <span className="text-[13px] text-slate-600">Daniel AutoIA</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[15px] font-semibold text-blue-700 group-hover:gap-2 transition-all duration-300">
                    Leer
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>

            {/* Artículo 3 - IA */}
            <a href="/concesionarias/blog/ia-mercado-automotor" className="group block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-52 bg-gradient-to-br from-purple-600 via-purple-500 to-pink-400 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
                    <polygon points="200,20 380,180 20,180" fill="white" />
                  </svg>
                </div>
                <div className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-[13px] font-semibold text-white">Tendencia</span>
                </div>
                <div className="absolute bottom-4 right-4 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 bg-purple-50 text-purple-700 text-[13px] font-semibold rounded-xl">IA</span>
                  <span className="text-[17px] text-slate-600">4 min de lectura</span>
                </div>
                <h3 className="text-[21px] font-semibold text-slate-900 group-hover:text-blue-700 transition-colors duration-300 leading-snug">
                  El impacto de la IA en el mercado automotor
                </h3>
                <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                  Como la inteligencia artificial esta cambiando la forma de vender, cotizar y atender clientes en el sector automotor.
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-700 text-[13px] font-semibold">D</span>
                    </div>
                    <span className="text-[13px] text-slate-600">Daniel AutoIA</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[15px] font-semibold text-blue-700 group-hover:gap-2 transition-all duration-300">
                    Leer
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
      </FadeIn>

      {/* ===== TESTIMONIOS / RESEÑAS ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[21px] font-semibold text-blue-700">Testimonios</p>
            <h2 className="mt-2 text-[28px] sm:text-[28px] font-semibold text-slate-900">
              Lo que dicen nuestros clientes
            </h2>
            <p className="mt-4 text-[21px] text-slate-600 max-w-2xl mx-auto">
              Concesionarias de todo el pais ya confian en AutoIA para vender mas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Testimonio 1 */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;Desde que implementamos AutoIA, cerramos un 35% mas de ventas. El cotizador conectado a MercadoLibre nos dio mucha credibilidad con los clientes.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-700 font-semibold text-[13px]">ML</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Martin Lopez</p>
                  <p className="text-slate-600 text-[13px]">Concesionaria Lopez, Cordoba</p>
                </div>
              </div>
            </div>

            {/* Testimonio 2 */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;El bot de WhatsApp nos cambio la vida. Atiende los fines de semana y feriados, y nos deja leads calificados. Es como tener un vendedor extra sin sueldo.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-800 font-semibold text-[13px]">GR</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Garcia & Rodriguez</p>
                  <p className="text-slate-600 text-[13px]">Automotora del Sur, Buenos Aires</p>
                </div>
              </div>
            </div>

            {/* Testimonio 3 */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;Lo que mas nos gusta es la personalizacion. Nuestra web parece hecha a medida, pero fue todo automatico. Los clientes piensan que gastamos fortuna.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 font-semibold text-[13px]">CF</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Carlos Fernandez</p>
                  <p className="text-slate-600 text-[13px]">AutoCenter, Rosario</p>
                </div>
              </div>
            </div>

            {/* Testimonio 4 */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;Ahorramos 40 horas al mes en atencion telefonica. Ahora nuestro equipo se dedica a cerrar ventas en lugar de contestar las mismas preguntas.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-800 font-semibold text-[13px]">RM</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Ricardo Martinez</p>
                  <p className="text-slate-600 text-[13px]">Autos del Norte, Mendoza</p>
                </div>
              </div>
            </div>

            {/* Testimonio 5 */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;La instalacion fue rapidisima, en 10 minutos ya teniamos todo funcionando. El soporte tecnico es excelente, siempre responden al toque.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                  <span className="text-rose-800 font-semibold text-[13px]">SP</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Sofia Perez</p>
                  <p className="text-slate-600 text-[13px]">Sur Motors, La Plata</p>
                </div>
              </div>
            </div>

            {/* Testimonio 6 */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-[15px] mb-6">
                &quot;Pasamos de perder leads los findes a tener el 80% calificados automaticamente. AutoIA es la mejor inversion que hicimos este ano.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-indigo-600 font-semibold text-[13px]">JG</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">Jorge Gonzalez</p>
                  <p className="text-slate-600 text-[13px]">Automotora Central, Santa Fe</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-slate-200 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-semibold text-[15px]">A</span>
                </div>
                <span className="text-[21px] font-semibold text-white">{sitio.pie.titulo || "AutoIA"}</span>
              </div>
              <p className="text-slate-300 text-[15px] max-w-xs">
                {sitio.pie.frase || "Inteligencia artificial para concesionarias automotor en Argentina. Web, cotizador y WhatsApp."}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white text-[15px] mb-4">Producto</h4>
              <ul className="space-y-2">
                <li><a href="#como-funciona" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Como Funciona</a></li>
                <li><a href="#demo" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Demo</a></li>
                <li><a href="#pricing" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Planes</a></li>
                <li><a href={`${panelUrl}/login`} target="_blank" rel="noreferrer" className="text-[15px] text-blue-400 font-semibold hover:text-blue-300 transition-colors duration-200">Ingresar al Panel →</a></li>
                <li><a href="/concesionarias/ayuda" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Centro de Ayuda</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white text-[15px] mb-4">Comunidad</h4>
              <ul className="space-y-2">
                <li><a href="/concesionarias/referidos" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Programa de Referidos</a></li>
                <li><a href="/concesionarias/partners" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Programa de Partners</a></li>
                <li><a href="/concesionarias/blog" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white text-[15px] mb-4">Legal & Administración</h4>
              <ul className="space-y-2">
                <li><a href="/concesionarias/terminos" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Terminos y Condiciones</a></li>
                <li><a href="/concesionarias/privacidad" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Politicas de Privacidad</a></li>
                <li><a href={`${panelUrl}/admin`} target="_blank" rel="noreferrer" className="text-[15px] text-amber-400/90 hover:text-amber-300 font-medium transition-colors duration-200">Portal SuperAdmin (CEO)</a></li>
                <li><a href="mailto:hola@autoia.com.ar" className="text-[15px] text-slate-300 hover:text-white transition-colors duration-200">Contacto</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[15px] text-slate-300">&copy; 2025 {sitio.pie.titulo || "AutoIA"}. {sitio.pie.copyright || "Todos los derechos reservados."}</p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-600 hover:text-white transition-colors duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
              </a>
              <a href="#" className="text-slate-600 hover:text-white transition-colors duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="#" className="text-slate-600 hover:text-white transition-colors duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
            </div>
          </div>
        </div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="pie-redes-zona">
            <RedesPie datos={redesDe(sitio)} />
          </div>
        </div>
      </footer>

            {/* ===== BOTONES FLOTANTES: los mismos iconos y pulsos de la tienda Shopify ===== */}
      <div className="flotantes">
        <a className="llam-btn" style={{ display: sitio.flotantes.llamada === 'no' ? 'none' : undefined }} href={`tel:+${sitio.contacto.whatsapp}`} aria-label="Llamanos por telefono">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
        </a>
        <button className="bot-btn" style={{ display: sitio.flotantes.asistente === 'no' ? 'none' : undefined }} type="button" onClick={() => setChatOpen(!chatOpen)} aria-label="Abrir el asistente" aria-expanded={chatOpen}>
          {chatOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.6a8.2 8.2 0 0 1-8.8 8.2 9.4 9.4 0 0 1-2.9-.5L4 21l1.6-4.6A8.2 8.2 0 0 1 12 3a8.2 8.2 0 0 1 9 8.6z"/><circle cx="8.6" cy="11.8" r="1.15" fill="currentColor" stroke="none"/><circle cx="12" cy="11.8" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.4" cy="11.8" r="1.15" fill="currentColor" stroke="none"/></svg>
          )}
        </button>
        <a className="chat-btn" style={{ display: sitio.flotantes.whatsapp === 'no' ? 'none' : undefined }} href={`https://wa.me/${sitio.contacto.whatsapp}?text=${encodeURIComponent(sitio.contacto.whatsappMensaje)}`} target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.1c-.25.7-1.44 1.35-1.99 1.4-.55.05-1.09.25-3.79-.83-3.17-1.28-5.15-4.55-5.31-4.76-.16-.21-1.26-1.7-1.26-3.24 0-1.54.8-2.3 1.09-2.61.29-.31.63-.39.84-.39.21 0 .42 0 .6.01.19.01.45-.07.7.53.25.6.86 2.13.94 2.29.08.16.13.35.03.56-.1.21-.15.34-.3.52-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.18-.21.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.13.07.75-.18 1.45z"/></svg>
        </a>
      </div>

{/* Ventana de chat */}
      {chatOpen && (
        <div className="ventana-ia w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transition-all duration-300 ease-in-out">
          {/* Header */}
          <div className="bg-blue-600 px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold text-[15px]">Mimo Auto IA</p>
              <p className="text-blue-200 text-[13px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block"></span>
                En linea
              </p>
            </div>
          </div>

          {/* Mensajes */}
          <div className="h-72 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-[15px] leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-md'
                    : 'bg-white text-slate-700 border border-slate-100 shadow-sm rounded-bl-md'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-100 bg-white">
            <form
              onSubmit={(e) => { e.preventDefault(); handleChatSend() }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Escribi un mensaje..."
                className="flex-1 px-4 py-2.5 bg-slate-100 rounded-full text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              />
              <button
                type="submit"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 hover:bg-blue-700 hover:shadow-md"
              >
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ===== MODAL ONBOARDING & SUSCRIPCIÓN ===== */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />

          {/* Modal */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-5 text-white shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[21px] font-semibold text-white">Alta de Concesionaria</h3>
                  <p className="text-white text-[13px] mt-0.5">Acceso inmediato al panel de control y cotizador</p>
                </div>
                <button onClick={closeModal} className="text-blue-200 hover:text-white transition-colors duration-200">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-5 overflow-y-auto space-y-4">
              {leadEnviado ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-emerald-800" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                    </svg>
                  </div>
                  <h4 className="text-[21px] font-semibold text-slate-900 mb-1">¡Cuenta creada con éxito!</h4>
                  <p className="text-[15px] text-slate-600 mb-4">
                    Redirigiendo a la configuración de tu concesionaria...
                  </p>
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  
                  {/* Selector de Plan */}
                  <div>
                    <label className="block text-[15px] font-semibold text-slate-700 mb-2">1. Seleccioná tu Plan</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'basica' as const, name: 'Básica', price: '$100' },
                        { id: 'pro' as const, name: 'Pro', price: '$105', popular: true },
                        { id: 'premium' as const, name: 'Premium IA', price: '$110' },
                      ].map((p) => (
                        <button
                          type="button"
                          key={p.id}
                          onClick={() => setSelectedPlan(p.id)}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            selectedPlan === p.id
                              ? 'border-blue-600 bg-blue-50/80 text-blue-900 ring-2 ring-blue-500/20 font-semibold'
                              : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-slate-50/50'
                          }`}
                        >
                          <p className="text-[13px] font-semibold">{p.name}</p>
                          <p className="text-[21px] font-semibold text-blue-700">{p.price}</p>
                          <span className="text-[13px] text-slate-600">/mes</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {onboardError && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-[13px] rounded-xl flex items-center gap-2">
                      <svg className="w-4 h-4 shrink-0 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      <span>{onboardError}</span>
                    </div>
                  )}

                  {/* Datos de la Concesionaria */}
                  <div>
                    <label className="block text-[15px] font-semibold text-slate-700 mb-2">2. Datos de tu Concesionaria</label>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[13px] font-medium text-slate-600 mb-1">Nombre de la Agencia / Concesionaria</label>
                        <input
                          type="text"
                          required
                          value={leadForm.concesionaria}
                          onChange={(e) => setLeadForm({ ...leadForm, concesionaria: e.target.value })}
                          className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Ej: Automotores del Centro"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[13px] font-medium text-slate-600 mb-1">Tu Nombre</label>
                          <input
                            type="text"
                            required
                            value={leadForm.nombre}
                            onChange={(e) => setLeadForm({ ...leadForm, nombre: e.target.value })}
                            className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Martín López"
                          />
                        </div>
                        <div>
                          <label className="block text-[13px] font-medium text-slate-600 mb-1">Teléfono / WhatsApp</label>
                          <input
                            type="tel"
                            required
                            value={leadForm.telefono}
                            onChange={(e) => setLeadForm({ ...leadForm, telefono: e.target.value })}
                            className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="+54 9 11 ..."
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[13px] font-medium text-slate-600 mb-1">Email Comercial (Login)</label>
                          <input
                            type="email"
                            required
                            value={leadForm.email}
                            onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                            className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="contacto@agencia.com"
                          />
                        </div>
                        <div>
                          <label className="block text-[13px] font-medium text-slate-600 mb-1">Contraseña de Acceso</label>
                          <input
                            type="password"
                            required
                            value={leadForm.password}
                            onChange={(e) => setLeadForm({ ...leadForm, password: e.target.value })}
                            className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Mínimo 6 caracteres"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Botones de Acción */}
                  <div className="pt-3 space-y-2">
                    <button
                      type="submit"
                      disabled={loadingOnboard || !leadForm.concesionaria || !leadForm.email}
                      onClick={(e) => handleSubmitOnboarding(e, 'mercadopago')}
                      className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-[15px] rounded-xl shadow-lg shadow-blue-500/25 hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {loadingOnboard ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <span>Pagar y Activar Suscripción con Mercado Pago</span>
                        </>
                      )}
                    </button>

                    <p className="text-[13px] text-slate-600 text-center pt-1">
                      Acceso instantáneo a tu panel en <span className="font-semibold text-slate-600">panel006.rootneaz.com/dashboard</span>
                    </p>
                  </div>

                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===== IMMERSIVE PREVIEWER ===== */}
      {immersivePreviewerOpen && selectedPremiumTheme && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setImmersivePreviewerOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div>
                <h3 className="font-semibold text-slate-900">{selectedPremiumTheme.nombre}</h3>
                <p className="text-[13px] text-slate-600">{selectedPremiumTheme.desc}</p>
              </div>
              <button
                onClick={() => setImmersivePreviewerOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-slate-300 transition-colors"
              >
                <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <iframe
              src={`${panelUrl}/demo-${selectedPremiumTheme.nombre.toLowerCase()}?theme=${selectedPremiumTheme.nombre.toLowerCase()}`}
              className="flex-1 w-full border-0"
              title={`Preview ${selectedPremiumTheme.nombre}`}
            />
          </div>
        </div>
      )}
    </div>
  )
}

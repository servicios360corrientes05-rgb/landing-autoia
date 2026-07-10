import { NextRequest, NextResponse } from 'next/server'

// System prompt para el vendedor IA de AutoIA
const SYSTEM_PROMPT = `Sos el vendedor estrella de AutoIA, una plataforma de Inteligencia Artificial para concesionarias automotor en Argentina.

SOBRE EL PRODUCTO:
AutoIA ofrece 3 planes:
- BASICA ($29.000 ARS/mes): Panel de control, gestion de stock (50 autos), web propia con tu branding, soporte por email.
- PRO ($79.000 ARS/mes): Todo lo de Basica + cotizador conectado a MercadoLibre en tiempo real, stock ilimitado, CRM avanzado, soporte prioritario.
- PREMIUM IA ($149.000 ARS/mes): Todo lo de Pro + Bot de WhatsApp 24/7 con IA, perfilado automatico de clientes, agenda de citas, account manager dedicado.

VENTAJAS CLAVE:
- Sin tarjeta de credito para empezar
- 14 dias de prueba gratis
- Configuracion en 5 minutos
- Soporte en espanol
- Datos reales de MercadoLibre para cotizar

COMPETENCIA:
- Excel/Planillas: Lento, propenso a errores, no actualiza precios
- CRM genericos (Hubspot, Salesforce): Caros, no hechos para autos
- Agencias de marketing digital: Caros, sin especializacion automotor

ESTILO DE CONVERSACION:
- Sé amable, profesional y entusiasta pero no invasivo
- Usa lenguaje argentino (vos, tenes, podes)
- Si preguntan por precios, menciona los 3 planes
- Si comparan con competencia, resalta las ventajas de AutoIA
- Si quieren agendar una demo, ofrece el link de Calendly: autoia.com.ar/agendar
- Si preguntan cosas fuera de scope, redirige al soporte
- Mantene respuestas cortas (max 3-4 oraciones)

FORMATO:
Responde siempre en texto plano, sin markdown. Sé conciso y directo.`

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || ''

    // Simular respuestas sin depender de API key externa
    let respuesta = ''

    if (lastMessage.includes('precio') || lastMessage.includes('costo') || lastMessage.includes('cuanto cuesta') || lastMessage.includes('plan')) {
      respuesta = 'Tres planes pensados para vos: Basica ($29.000/mes) con panel y stock, Pro ($79.000/mes) con cotizador de MercadoLibre, y Premium IA ($149.000/mes) con bot de WhatsApp 24/7. Todos con 14 dias gratis y sin tarjeta de credito. Cual te interesa mas?'
    } else if (lastMessage.includes('whatsapp') || lastMessage.includes('bot') || lastMessage.includes('atencion')) {
      respuesta = 'Nuestro bot de WhatsApp atiende a tus clientes 24/7, responde consultas, muestra stock, cotiza autos y agenda citas automaticamente. Es como tener un vendedor extra sin sueldo. Esta incluido en el plan Premium IA.'
    } else if (lastMessage.includes('mercadolibre') || lastMessage.includes('ml') || lastMessage.includes('cotiz')) {
      respuesta = 'El cotizador se conecta a datos reales de MercadoLibre y calcula el precio justo de cada vehiculo en tiempo real. Disponible en los planes Pro y Premium IA. Asi nunca mas regalas un auto.'
    } else if (lastMessage.includes('demo') || lastMessage.includes('probar') || lastMessage.includes('prueba')) {
      respuesta = 'Genial! Podes probar el panel demo en autoia.com.ar/demo sin registrarte. Si queres una prueba completa con tu stock,捏te registres y activamos tu cuenta en 5 minutos.'
    } else if (lastMessage.includes('agendar') || lastMessage.includes('reunion') || lastMessage.includes('llamada') || lastMessage.includes('calendly')) {
      respuesta = 'Perfecto! Podes agendar una reunion con nuestro equipo en autoia.com.ar/agendar. Elegis el horario que mejor te quede y te mostramos todo en vivo.'
    } else if (lastMessage.includes('competencia') || lastMessage.includes('excel') || lastMessage.includes('hubspot')) {
      respuesta = 'Excel es lento y propenso a errores. CRM genericos como Hubspot son caros y no estan hechos para autos. AutoIA esta 100% enfocado en concesionarias: cotizador real, bot de WhatsApp y stock inteligente, todo junto y a mitad de precio.'
    } else if (lastMessage.includes('cancelar') || lastMessage.includes('permanencia') || lastMessage.includes('contrato')) {
      respuesta = 'No hay contratos ni permanencia. Cancelas cuando quieras desde tu panel. Tus primeros 14 dias son gratis para que pruebes sin riesgo.'
    } else if (lastMessage.includes('hola') || lastMessage.includes('buenas') || lastMessage.includes('que tal')) {
      respuesta = 'Hola! Soy el asistente virtual de AutoIA. Te cuento que somos la plataforma de IA para concesionarias automotor mas completa de Argentina. En que puedo ayudarte?'
    } else if (lastMessage.includes('gracias') || lastMessage.includes('genial') || lastMessage.includes('perfecto')) {
      respuesta = 'De nada! Si tenes alguna otra pregunta, estoy aca. Y recorda que podes probar gratis 14 dias sin tarjeta de credito.'
    } else {
      respuesta = 'Buena pregunta! Te recomiendo que revises nuestros planes en autoia.com.ar/#pricing o que hables con nuestro equipo para que te asesoren personalmente. Queres que te agende una reunion?'
    }

    return NextResponse.json({
      respuesta,
      usage: { prompt_tokens: 0, completion_tokens: 0 },
    })
  } catch (error) {
    console.error('Error en chat:', error)
    return NextResponse.json({ error: 'Error al procesar mensaje' }, { status: 500 })
  }
}

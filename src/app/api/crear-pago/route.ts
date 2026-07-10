import { NextRequest, NextResponse } from 'next/server'

// En produccion, esto se conecta a la API de MercadoPago
// https://www.mercadopago.com.ar/developers/en/docs/checkout-pro/integrate-checkout-pro/server

export async function POST(req: NextRequest) {
  try {
    const { cotizacionId, auto, monto, titulo } = await req.json()

    // Simulacion: en produccion crear Preference en MercadoPago
    // const preference = await mercadopago.preferences.create({
    //   items: [{
    //     title: titulo,
    //     quantity: 1,
    //     unit_price: monto,
    //     currency_id: 'ARS',
    //   }],
    //   external_reference: cotizacionId,
    //   back_urls: {
    //     success: `${process.env.NEXT_PUBLIC_URL}/cotizacion/${cotizacionId}?pago=ok`,
    //     failure: `${process.env.NEXT_PUBLIC_URL}/cotizacion/${cotizacionId}?pago=fallo`,
    //     pending: `${process.env.NEXT_PUBLIC_URL}/cotizacion/${cotizacionId}?pago=pendiente`,
    //   },
    //   auto_return: 'approved',
    //   notification_url: `${process.env.NEXT_PUBLIC_URL}/api/webhook-mercadopago`,
    // })

    // Por ahora simulamos el flujo con redirect directo
    const paymentData = {
      id: cotizacionId,
      auto,
      monto,
      estado: 'pendiente',
      timestamp: new Date().toISOString(),
    }

    // En produccion: return { init_point: preference.init_point }
    // Simulamos redirect a una URL de MercadoPago de prueba
    console.log('Pago creado:', paymentData)

    return NextResponse.json({
      success: true,
      init_point: null, // En produccion: preference.init_point
      message: 'Pago listo para procesar. En produccion redirige a MercadoPago.',
      data: paymentData,
    })
  } catch (error) {
    console.error('Error creando pago:', error)
    return NextResponse.json({ error: 'Error al crear pago' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

// Webhook que MercadoPago llama cuando un pago cambia de estado
// Documentacion: https://www.mercadopago.com.ar/developers/en/docs/your-integrations/notifications/webhooks

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // En produccion: verificar la firma del webhook con tu secret
    // const signature = req.headers.get('x-signature')
    // if (!verifySignature(body, signature)) {
    //   return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    // }

    const { type, data } = body

    if (type === 'payment') {
      // En produccion: consultar el estado del pago
      // const payment = await mercadopago.payment.get(data.id)

      const paymentStatus = 'approved' // payment.status
      const cotizacionId = body.external_reference // payment.external_reference

      if (paymentStatus === 'approved') {
        // 1. Marcar auto como "Reservado" en la base de datos
        // await db.vehicles.update({ id: vehicleId }, { status: 'reservado' })

        // 2. Enviar email de confirmacion al vendedor
        const resend = getResend()
        await resend?.emails.send({
          from: 'AutoIA <notificaciones@autoia.com.ar>',
          to: 'daniel@autoia.com.ar',
          subject: `Reserva confirmada! Auto vendido por seña - Cotizacion #${cotizacionId}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="text-align: center; margin-bottom: 24px;">
                <div style="display: inline-block; width: 48px; height: 48px; background: #16A34A; border-radius: 50%; line-height: 48px; color: white; font-size: 24px;">✓</div>
              </div>
              <h1 style="color: #0f172a; font-size: 22px; text-align: center;">Reserva confirmada!</h1>
              <p style="color: #475569; text-align: center; line-height: 1.6;">
                Un cliente acaba de reservar un auto con una seña de <strong>$50.000</strong>.
              </p>
              <div style="background: #f8fafc; border-radius: 12px; padding: 20px; margin: 20px 0;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr><td style="padding: 8px 0; color: #64748b;">Cotizacion:</td><td style="padding: 8px 0; font-weight: bold; text-align: right;">#${cotizacionId}</td></tr>
                  <tr><td style="padding: 8px 0; color: #64748b;">Estado:</td><td style="padding: 8px 0; font-weight: bold; text-align: right; color: #16A34A;">Aprobado</td></tr>
                  <tr><td style="padding: 8px 0; color: #64748b;">Seña:</td><td style="padding: 8px 0; font-weight: bold; text-align: right;">$50.000</td></tr>
                </table>
              </div>
              <p style="color: #475569; text-align: center; line-height: 1.6;">
                El auto ha sido marcado como <strong>"Reservado"</strong> en tu stock. Contacta al cliente para coordinar la entrega.
              </p>
            </div>
          `,
        })

        // 3. Enviar WhatsApp al vendedor (opcional)
        // await sendWhatsAppNotification(vendedorPhone, `Seña confirmada para cotizacion #${cotizacionId}`)
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Error en webhook:', error)
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 })
  }
}

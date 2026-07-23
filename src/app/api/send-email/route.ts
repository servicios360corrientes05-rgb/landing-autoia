import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { type, concesionaria, nombre, email, autos, colegaNombre, colegaEmail, colegaTelefono, colegaEmpresa } = body

    const resend = getResend()

    if (type === 'lead') {
      // Email al dueño (Daniel)
      await resend?.emails.send({
        from: 'AutoIA <notificaciones@autoia.com.ar>',
        to: 'daniel@autoia.com.ar',
        subject: `Nuevo Lead B2B: ${concesionaria}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563EB;">Nuevo Lead desde la Landing Page</h2>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Concesionaria:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${concesionaria}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Contacto:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${nombre}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Email:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${email}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Stock:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${autos} autos</td></tr>
            </table>
            <p style="color: #64748b; font-size: 14px;">Este lead solicito prueba gratis de 14 dias.</p>
          </div>
        `,
      })

      // Email de bienvenida a la agencia
      await resend?.emails.send({
        from: 'AutoIA <hola@autoia.com.ar>',
        to: email,
        subject: `Bienvenido a AutoIA, ${concesionaria}!`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <div style="display: inline-block; width: 48px; height: 48px; background: #2563EB; border-radius: 12px; line-height: 48px; color: white; font-weight: bold; font-size: 20px;">A</div>
            </div>
            <h1 style="color: #0f172a; font-size: 24px; text-align: center;">Hola ${nombre}, bienvenido a AutoIA!</h1>
            <p style="color: #475569; line-height: 1.6; text-align: center;">
              Gracias por confiar en nosotros para transformar la experiencia digital de <strong>${concesionaria}</strong>.
            </p>
            <div style="background: #f8fafc; border-radius: 12px; padding: 24px; margin: 24px 0;">
              <h3 style="color: #0f172a; font-size: 16px; margin-bottom: 12px;">Proximos pasos:</h3>
              <ol style="color: #475569; line-height: 1.8; padding-left: 20px;">
                <li>Nuestro equipo te contactara en los proximos <strong>15 minutos</strong>.</li>
                <li>Te ayudaremos a configurar tu panel y cargar tu stock.</li>
                <li>En menos de 24 horas tu web estara operativa.</li>
              </ol>
            </div>
            <p style="color: #475569; line-height: 1.6; text-align: center;">
              Si tenes alguna pregunta, respondenos a este mail o escribinos a <a href="mailto:hola@autoia.com.ar" style="color: #2563EB;">hola@autoia.com.ar</a>.
            </p>
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <p style="color: #94a3b8; font-size: 12px;">AutoIA - Inteligencia Artificial para Concesionarias</p>
            </div>
          </div>
        `,
      })

      return NextResponse.json({ success: true, message: 'Emails enviados correctamente' })
    }

    if (type === 'referral') {
      // Email al dueño (Daniel) con la referencia
      await resend?.emails.send({
        from: 'AutoIA <notificaciones@autoia.com.ar>',
        to: 'daniel@autoia.com.ar',
        subject: `Nueva Referencia: ${colegaNombre} de ${nombre}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #16A34A;">Nueva Referencia - Programa de Referidos</h2>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Referido por:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${nombre} (${email})</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Colega:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${colegaNombre}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Email colega:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${colegaEmail}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Telefono:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${colegaTelefono || 'No informado'}</td></tr>
              <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Concesionaria:</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${colegaEmpresa || 'No informada'}</td></tr>
            </table>
          </div>
        `,
      })

      return NextResponse.json({ success: true, message: 'Referencia registrada correctamente' })
    }

    return NextResponse.json({ error: 'Tipo de email invalido' }, { status: 400 })
  } catch (error) {
    console.error('Error enviando email:', error)
    return NextResponse.json({ error: 'Error al enviar email' }, { status: 500 })
  }
}

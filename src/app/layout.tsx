import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import './flotantes.css'
import './pie-redes.css'
import './landing-oficio.css'
import CookieConsent from '@/components/CookieConsent'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AutoIA - La IA que transforma tu Concesionaria | Web, Cotizador y WhatsApp',
  description: 'Plataforma de Inteligencia Artificial para concesionarias automotor en Argentina. Web propia, cotizador conectado a MercadoLibre y Bot de WhatsApp 24/7.',
  keywords: ['concesionaria', 'inteligencia artificial', 'cotizador autos', 'whatsapp bot', 'mercado libre', 'ventas automotor', 'ia automotriz'],
  authors: [{ name: 'AutoIA' }],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'AutoIA',
    title: 'AutoIA - La IA que transforma tu Concesionaria',
    description: 'Web propia, cotizador conectado a MercadoLibre y Bot de WhatsApp 24/7. Tu concesionaria vendiendo con Inteligencia Artificial.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AutoIA - Inteligencia Artificial para Concesionarias',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoIA - La IA que transforma tu Concesionaria',
    description: 'Web propia, cotizador conectado a MercadoLibre y Bot de WhatsApp 24/7.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID

  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="icon" href="/concesionarias/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#2563EB" />

        {/* Google Analytics */}
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                `,
              }}
            />
          </>
        )}

        {/* Meta (Facebook) Pixel */}
        {pixelId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${pixelId}');
                fbq('track', 'PageView');
              `,
            }}
          />
        )}
      </head>
      <body className={inter.className}>
        {children}
        <CookieConsent />
      </body>
    </html>
  )
}

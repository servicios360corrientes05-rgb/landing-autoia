import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_URL || 'https://autoia.com.ar'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/', '/demo/'] },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}

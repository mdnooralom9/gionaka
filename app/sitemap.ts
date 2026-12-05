export const dynamic = 'force-static'
import type { MetadataRoute } from 'next'

const SITE_URL = 'https://gionaka.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/privacy', '/terms', '/help'].map((path) => ({
    url: SITE_URL + path,
  }))
}

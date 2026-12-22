import type { MetadataRoute } from 'next'
import { BILINGUAL_ROUTES, SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return BILINGUAL_ROUTES.flatMap(({ path, changeFrequency, priority }) => {
    const enUrl = `${SITE_URL}${path || '/'}`
    const arUrl = `${SITE_URL}/ar${path}`
    const languages = {
      en: enUrl,
      ar: arUrl,
      'x-default': enUrl,
    }

    return [
      {
        url: enUrl,
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages },
      },
      {
        url: arUrl,
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages },
      },
    ]
  })
}

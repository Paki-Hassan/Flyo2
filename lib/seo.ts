import type { Metadata } from 'next'

const FALLBACK_SITE_URL = 'https://flyo2.com'

function resolveSiteUrl(): string {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.APP_URL?.trim() || FALLBACK_SITE_URL
  try {
    return new URL(candidate).origin
  } catch {
    return FALLBACK_SITE_URL
  }
}

export const SITE_URL = resolveSiteUrl()

export interface Flyo2RouteConfig {
  path: string
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority: number
}

export const BILINGUAL_ROUTES: readonly Flyo2RouteConfig[] = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/ota-solutions', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/gds-pro', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/iata-setup', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/digital-marketing', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/get-started', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/faqs', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy-policy-GDS-Pro', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/dpt', changeFrequency: 'yearly', priority: 0.3 },
] as const

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1376,
  height: 768,
  alt: 'FlyO2.com — Smart Automation Infrastructure for Modern Travel',
}

export function buildAlternates(
  routePath: string,
  locale: 'en' | 'ar',
): NonNullable<Metadata['alternates']> {
  const normalized = routePath === '/' ? '' : routePath
  const enPath = normalized || '/'
  const arPath = `/ar${normalized}`

  return {
    canonical: locale === 'ar' ? arPath : enPath,
    languages: {
      en: enPath,
      ar: arPath,
      'x-default': enPath,
    },
  }
}

export function buildLocalizedMetadata({
  routePath,
  locale,
  title,
  description,
}: {
  routePath: string
  locale: 'en' | 'ar'
  title: string
  description: string
}): Metadata {
  const normalized = routePath === '/' ? '' : routePath
  const canonicalPath = locale === 'ar' ? `/ar${normalized}` : normalized || '/'

  return {
    title,
    description,
    alternates: buildAlternates(routePath, locale),
    openGraph: {
      type: 'website',
      url: canonicalPath,
      siteName: 'FlyO2.com',
      title,
      description,
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_SA'],
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
}

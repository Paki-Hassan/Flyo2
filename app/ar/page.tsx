import type { Metadata } from 'next'
import { Flyo2Site } from '@/components/flyo2/flyo2-site'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/',
  locale: 'ar',
  title: 'FlyO2 | بنية تحتية لتجارة الطيران وحلول وكالات السفر',
  description:
    'تقدم Flyo2.com تطوير مواقع الحجز OTA، وعقود حوافز أماديوس وسيبر، وأتمتة GDS عبر GDS Pro، وتفعيل نظام أياتا مسبق الدفع IATA EasyPay.',
})

export default function ArabicHomePage() {
  return <Flyo2Site initialLocale="ar" />
}

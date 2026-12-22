import type { Metadata } from 'next'
import { Flyo2FaqsView } from '@/components/flyo2/flyo2-faqs-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/faqs',
  locale: 'ar',
  title: 'الأسئلة الشائعة — FlyO2.com و GDS Pro',
  description:
    'الأسئلة الشائعة حول إضافة GDS Pro لمتصفح Google Chrome ومواقع الحجز OTA وتفعيل IATA EasyPay والتسويق الرقمي لوكالات السفر.',
})

export default function ArabicFaqsPage() {
  return <Flyo2FaqsView initialLocale="ar" />
}

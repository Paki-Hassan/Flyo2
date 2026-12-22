import type { Metadata } from 'next'
import { Flyo2FaqsView } from '@/components/flyo2/flyo2-faqs-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/faqs',
  locale: 'en',
  title: 'FAQs — FlyO2.com & GDS Pro',
  description:
    'Frequently asked questions about GDS Pro Google Chrome Extension, custom OTA websites, IATA EasyPay onboarding, and digital marketing for travel agencies.',
})

export default function FaqsPage() {
  return <Flyo2FaqsView initialLocale="en" />
}

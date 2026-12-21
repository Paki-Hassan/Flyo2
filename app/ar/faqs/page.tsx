import type { Metadata } from 'next'
import { Flyo2FaqsView } from '@/components/flyo2/flyo2-faqs-view'

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة — FlyO2.com و GDS Pro',
  description:
    'الأسئلة الشائعة حول إضافة GDS Pro لمتصفح Google Chrome ومواقع الحجز OTA وتفعيل IATA EasyPay والتسويق الرقمي لوكالات السفر.',
}

export default function ArabicFaqsPage() {
  return <Flyo2FaqsView initialLocale="ar" />
}

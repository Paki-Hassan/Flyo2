import type { Metadata } from 'next'
import { Flyo2GetStartedView } from '@/components/flyo2/flyo2-get-started-view'

export const metadata: Metadata = {
  title: 'ابدأ الآن — الاستشارة والتفعيل | FlyO2.com',
  description:
    'ابدأ مشروع موقع الحجز OTA، أو عقود حوافز أماديوس وسيبر، أو تفعيل GDS Pro، أو إعداد IATA EasyPay مع فريق FlyO2.com.',
}

export default function ArabicGetStartedPage() {
  return <Flyo2GetStartedView initialLocale="ar" />
}

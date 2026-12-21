import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'Digital Marketing — Travel Agency Growth | FlyO2.com',
  description:
    'Scale direct flight bookings, holiday inquiries, and travel agency conversions across KSA & UAE with bilingual search, social, and SEO campaigns.',
}

export default function DigitalMarketingPage() {
  return <Flyo2SolutionView slug="digital-marketing" initialLocale="en" />
}

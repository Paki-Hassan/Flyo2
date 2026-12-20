import type { Metadata } from 'next'
import { Flyo2PrivacyView } from '@/components/flyo2/flyo2-privacy-view'

export const metadata: Metadata = {
  title: 'Privacy Policy — GDS Pro & FlyO2.com',
  description:
    'Privacy Policy for GDS Pro (FlyO2.com) local browser processing and the FlyO2.com travel infrastructure platform.',
}

export default function PrivacyPage() {
  return <Flyo2PrivacyView initialLocale="en" />
}

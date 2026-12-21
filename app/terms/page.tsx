import type { Metadata } from 'next'
import { Flyo2TermsView } from '@/components/flyo2/flyo2-terms-view'

export const metadata: Metadata = {
  title: 'Terms & Conditions — FlyO2.com & GDS Pro',
  description:
    'Terms & Conditions governing the FlyO2.com website, enterprise travel technology solutions, and the GDS Pro Google Chrome Extension.',
}

export default function TermsPage() {
  return <Flyo2TermsView initialLocale="en" />
}

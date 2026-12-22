import type { Metadata } from 'next'
import { Flyo2DptView } from '@/components/flyo2/flyo2-dpt-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/dpt',
  locale: 'en',
  title: 'Data Processing Terms (DPT) — FlyO2.com & GDS Pro',
  description:
    'Data Processing Terms (DPT) supplementing the Terms & Conditions and Privacy Policy for FlyO2.com enterprise travel solutions and the GDS Pro Google Chrome Extension.',
})

export default function DptPage() {
  return <Flyo2DptView initialLocale="en" />
}

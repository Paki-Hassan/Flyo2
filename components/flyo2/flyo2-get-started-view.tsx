'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getFlyo2Content, type Flyo2Locale, type Flyo2SolutionId } from './flyo2-data'
import { Flyo2Contact } from './flyo2-contact'
import { Flyo2Header } from './flyo2-header'
import { Flyo2OxygenFooter } from './flyo2-oxygen-footer'

export function Flyo2GetStartedView({
  initialLocale = 'en',
}: {
  initialLocale?: Flyo2Locale
}) {
  const [locale, setLocale] = useState<Flyo2Locale>(initialLocale)
  const [selectedSolution, setSelectedSolution] = useState<Flyo2SolutionId>('custom-ota')
  const [prefilledMessage, setPrefilledMessage] = useState('')

  const isAr = locale === 'ar'
  const copy = getFlyo2Content(locale).contact

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar-SA' : 'en'
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [isAr])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const solutionParam = params.get('solution')
    if (
      solutionParam === 'custom-ota' ||
      solutionParam === 'digital-marketing' ||
      solutionParam === 'gds-incentives' ||
      solutionParam === 'gds-workflow' ||
      solutionParam === 'iata-easypay' ||
      solutionParam === 'other'
    ) {
      setSelectedSolution(solutionParam)
      const label = copy.solutionLabels[solutionParam]
      if (params.get('prefill') === '1') {
        setPrefilledMessage(
          isAr
            ? `طلب تفاصيل التفعيل لـ: ${label}`
            : `Request onboarding details for: ${label}`,
        )
      }
    }
  }, [copy.solutionLabels, isAr])

  function handleSwitchLocale(next: Flyo2Locale) {
    setLocale(next)
    if (typeof window !== 'undefined') {
      const targetPath = next === 'ar' ? '/ar/get-started' : '/get-started'
      const search = window.location.search
      const targetUrl = `${targetPath}${search}`
      if (`${window.location.pathname}${window.location.search}` !== targetUrl) {
        window.history.replaceState(null, '', targetUrl)
      }
    }
  }

  const basePath = isAr ? '/ar' : ''

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      lang={isAr ? 'ar-SA' : 'en'}
      className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#05070A] text-[#F8FAFC] antialiased"
    >
      {/* Subtle Cyber-Grid Backdrop & Ambient Radial Highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(56,189,248,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.04)_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -start-40 -top-40 size-[520px] rounded-full bg-[#38BDF8]/10 blur-[140px]" />
        <div className="absolute -end-32 top-1/4 size-[560px] rounded-full bg-[#7C3AED]/15 blur-[150px]" />
      </div>

      <Flyo2Header
        locale={locale}
        activePage="get-started"
        onSwitchLocale={handleSwitchLocale}
        inquirySolution={selectedSolution}
      />

      <main className="mx-auto w-full max-w-[1680px] flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-12 xl:px-12">
        <Link
          href={basePath || '/'}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-[#38BDF8]"
        >
          <ArrowLeft className={`size-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{isAr ? 'العودة إلى FlyO2.com' : 'Back to FlyO2.com'}</span>
        </Link>

        <div className="mt-6">
          <Flyo2Contact
            locale={locale}
            selectedSolution={selectedSolution}
            prefilledMessage={prefilledMessage}
            onSolutionChange={setSelectedSolution}
            isStandalonePage
          />
        </div>
      </main>

      <Flyo2OxygenFooter isAr={isAr} inquirySolution={selectedSolution} />
    </div>
  )
}

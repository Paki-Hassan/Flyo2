'use client'

import Link from 'next/link'
import type { Flyo2SolutionId } from './flyo2-data'
import { FLYO2_FOOTER_LINKS } from './flyo2-header'
import { Flyo2Logo } from './flyo2-logo'
import { Flyo2OxygenCanvas } from './flyo2-oxygen-canvas'

export function Flyo2OxygenFooter({
  isAr,
  isHome = false,
  inquirySolution,
}: {
  isAr: boolean
  isHome?: boolean
  inquirySolution?: Flyo2SolutionId
}) {
  const basePath = isAr ? '/ar' : ''
  const contactHref = inquirySolution
    ? `${basePath}/get-started?solution=${inquirySolution}`
    : `${basePath}/get-started`

  return (
    <footer className="relative overflow-hidden border-t border-[#38BDF8]/40 bg-gradient-to-b from-[#05070A] via-[#060C16] to-[#07182C] px-6 py-14 text-xs text-slate-300">
      {/* Luminous Upper Boundary Line Where O2 Bubbles Hit & Burst */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#7DD3FC]/80 to-transparent shadow-[0_0_14px_rgba(56,189,248,0.6)]"
      />

      {/* Live Canvas O2 Bubble & Upper-Border Burst Simulation */}
      <Flyo2OxygenCanvas />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-2">
          <Link
            href={basePath || '/'}
            aria-label="FlyO2.com Home"
            className="inline-flex w-fit items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
          >
            <Flyo2Logo variant="dark" size="sm" />
          </Link>
          <p className="text-slate-400">
            {isAr
              ? `© ${new Date().getFullYear()} FlyO2.com. جميع الحقوق محفوظة.`
              : `© ${new Date().getFullYear()} FlyO2.com. All rights reserved.`}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          {FLYO2_FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.isContact ? contactHref : `${basePath}${link.href}`}
              className="text-slate-300 transition-colors hover:text-[#38BDF8]"
            >
              {isAr ? link.labelAr : link.label}
            </Link>
          ))}
          <Link
            href={isAr ? '/ar/privacy' : '/privacy'}
            className="text-slate-300 transition-colors hover:text-[#38BDF8]"
          >
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </Link>
          <a
            dir="ltr"
            href="mailto:support@flyo2.com"
            className="font-medium text-white transition-colors hover:text-[#38BDF8]"
          >
            support@flyo2.com
          </a>
        </nav>
      </div>
    </footer>
  )
}

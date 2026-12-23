'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import type { Flyo2Locale, Flyo2SolutionId } from './flyo2-data'
import { Flyo2Logo } from './flyo2-logo'
import { Flyo2OxygenCanvas } from './flyo2-oxygen-canvas'

export type Flyo2PageKey =
  | 'home'
  | 'ota-solutions'
  | 'gds-pro'
  | 'iata-setup'
  | 'digital-marketing'
  | 'get-started'
  | 'privacy'
  | 'privacy-flyo2'
  | 'terms'
  | 'dpt'
  | 'faqs'

export const FLYO2_HEADER_PAGES = [
  { key: 'ota-solutions', slug: 'ota-solutions', label: 'OTA Website', labelAr: 'موقع OTA' },
  { key: 'gds-pro', slug: 'gds-pro', label: 'GDS Pro', labelAr: 'GDS Pro' },
  { key: 'iata-setup', slug: 'iata-setup', label: 'IATA Setup', labelAr: 'إعداد أياتا' },
  { key: 'digital-marketing', slug: 'digital-marketing', label: 'Digital Marketing', labelAr: 'التسويق الرقمي' },
] as const

export const FLYO2_FOOTER_LINKS = [
  { href: '/ota-solutions', label: 'OTA Website', labelAr: 'موقع OTA', isContact: false },
  { href: '/gds-pro', label: 'GDS Pro', labelAr: 'GDS Pro', isContact: false },
  { href: '/iata-setup', label: 'IATA Setup', labelAr: 'إعداد أياتا', isContact: false },
  { href: '/digital-marketing', label: 'Digital Marketing', labelAr: 'التسويق الرقمي', isContact: false },
  { href: '/get-started', label: 'Contact Us', labelAr: 'تواصل معنا', isContact: true },
] as const

export function Flyo2Header({
  locale,
  activePage,
  onSwitchLocale,
  onOpenInquiry,
  inquirySolution,
}: {
  locale: Flyo2Locale
  activePage: Flyo2PageKey
  onSwitchLocale: (next: Flyo2Locale) => void
  onOpenInquiry?: () => void
  inquirySolution?: Flyo2SolutionId
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isAr = locale === 'ar'
  const basePath = isAr ? '/ar' : ''
  const inquiryHref = inquirySolution
    ? `${basePath}/get-started?solution=${inquirySolution}`
    : `${basePath}/get-started`

  return (
    <header className="sticky top-0 z-50 border-b border-[#38BDF8]/30 bg-gradient-to-b from-[#05070A]/88 via-[#060C16]/88 to-[#07182C]/88 backdrop-blur-md">
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[1.5px] bg-gradient-to-r from-transparent via-[#7DD3FC]/75 to-transparent shadow-[0_0_12px_rgba(56,189,248,0.55)]"
        />
        <Flyo2OxygenCanvas compact />
        <div className="relative z-10 mx-auto flex h-16 max-w-[1680px] items-center justify-between gap-2 px-3 sm:gap-8 sm:px-6 lg:px-10 xl:px-12">
          <Link
            href={basePath || '/'}
            aria-label="FlyO2.com Home"
            className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
          >
            <Flyo2Logo variant="dark" size="md" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:gap-8 md:flex">
            {FLYO2_HEADER_PAGES.map((item) => {
              const isActive = activePage === item.key
              return (
                <Link
                  key={item.key}
                  href={`${basePath}/${item.slug}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors hover:text-[#38BDF8] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] ${
                    isActive ? 'text-[#38BDF8] underline underline-offset-4' : 'text-slate-300'
                  }`}
                >
                  {isAr ? item.labelAr : item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Language"
              className="flex shrink-0 items-center rounded-full border border-white/15 bg-white/[0.04] p-0.5 text-xs font-medium"
            >
              <button
                type="button"
                onClick={() => onSwitchLocale('en')}
                aria-pressed={!isAr}
                className={`h-8 whitespace-nowrap rounded-full px-2 transition-colors sm:px-3 ${
                  !isAr
                    ? 'bg-white text-[#05070A] shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onSwitchLocale('ar')}
                aria-pressed={isAr}
                aria-label="العربية (السعودية)"
                className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-2 transition-colors sm:px-3 ${
                  isAr
                    ? 'bg-white text-[#05070A] shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Image
                  src="/assets/flags/sa.png"
                  alt="Saudi Arabia flag"
                  width={16}
                  height={11}
                  referrerPolicy="no-referrer"
                  className="hidden h-[11px] w-[16px] shrink-0 rounded-[2px] object-cover ring-1 ring-black/10 min-[390px]:block"
                />
                <span>العربية</span>
              </button>
            </div>

            {onOpenInquiry ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  onOpenInquiry()
                }}
                className="hidden shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-5 py-2.5 text-sm font-semibold text-[#05070A] shadow-lg shadow-sky-500/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] md:inline-flex"
              >
                {isAr ? 'ابدأ الآن' : 'Get Started'}
              </button>
            ) : (
              <Link
                href={inquiryHref}
                className="hidden shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-5 py-2.5 text-sm font-semibold text-[#05070A] shadow-lg shadow-sky-500/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] md:inline-flex"
              >
                {isAr ? 'ابدأ الآن' : 'Get Started'}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex size-11 items-center justify-center rounded-lg border border-white/15 text-slate-100 transition-colors hover:bg-white/10 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#070A0F] px-6 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {FLYO2_HEADER_PAGES.map((item) => {
              const isActive = activePage === item.key
              return (
                <Link
                  key={item.key}
                  href={`${basePath}/${item.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-md px-2 text-sm font-medium ${
                    isActive
                      ? 'text-[#38BDF8]'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {isAr ? item.labelAr : item.label}
                </Link>
              )
            })}
            {onOpenInquiry ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  onOpenInquiry()
                }}
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-5 text-sm font-semibold text-[#05070A]"
              >
                {isAr ? 'ابدأ الآن' : 'Get Started'}
              </button>
            ) : (
              <Link
                href={inquiryHref}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-5 text-sm font-semibold text-[#05070A]"
              >
                {isAr ? 'ابدأ الآن' : 'Get Started'}
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}

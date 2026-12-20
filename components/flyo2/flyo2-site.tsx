'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { MotionConfig, motion } from 'motion/react'
import {
  ArrowRight,
  CreditCard,
  Globe,
  Mail,
  Menu,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react'
import { type Flyo2Locale, type Flyo2SolutionId } from './flyo2-data'
import { Flyo2Contact } from './flyo2-contact'
import { Flyo2GdsProShowcase } from './flyo2-gds-pro-showcase'
import { Flyo2Logo } from './flyo2-logo'

const navLinks = [
  { href: '#solutions', label: 'Solutions', labelAr: 'الحلول' },
  { href: '#gds-pro', label: 'GDS Pro', labelAr: 'GDS Pro' },
  { href: '#iata', label: 'IATA & Contracts', labelAr: 'أياتا والعقود' },
  { href: '#contact', label: 'Contact', labelAr: 'تواصل معنا' },
] as const

const pillars: Array<{
  id: Flyo2SolutionId
  anchorId?: string
  icon: typeof Globe
  accentText: string
  accentBox: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
}> = [
  {
    id: 'custom-ota',
    icon: Globe,
    accentText: 'text-[#38BDF8]',
    accentBox: 'bg-[#38BDF8]/10 border-[#38BDF8]/25',
    title: 'Custom OTA Websites',
    titleAr: 'مواقع الحجز الإلكترونية (OTA)',
    description:
      'Branded flight booking engines with multi-currency checkout & automated ticketing.',
    descriptionAr:
      'محركات حجز طيران بهويتك مع دفع متعدد العملات وإصدار تذاكر آلي.',
  },
  {
    id: 'gds-incentives',
    anchorId: 'iata',
    icon: ShieldCheck,
    accentText: 'text-indigo-400',
    accentBox: 'bg-indigo-500/10 border-indigo-400/25',
    title: 'Amadeus & Sabre Incentive Contracts',
    titleAr: 'عقود حوافز أماديوس وسيبر',
    description:
      'Direct commercial GDS agreements structured to maximize segment revenue.',
    descriptionAr:
      'اتفاقيات GDS تجارية مباشرة مهيكلة لتعظيم عوائد المقاطع.',
  },
  {
    id: 'gds-workflow',
    icon: Terminal,
    accentText: 'text-violet-400',
    accentBox: 'bg-[#7C3AED]/15 border-violet-400/25',
    title: 'GDS & Agency Workflow Integration',
    titleAr: 'تكامل GDS وأتمتة مسار العمل',
    description: 'Seamless API, PNR & mid/back-office connectivity.',
    descriptionAr: 'ربط سلس عبر واجهات API وملفات الحجز وأنظمة المكاتب.',
  },
  {
    id: 'iata-easypay',
    icon: CreditCard,
    accentText: 'text-emerald-400',
    accentBox: 'bg-emerald-500/10 border-emerald-400/25',
    title: 'Pre-Paid IATA (EasyPay) Setup',
    titleAr: 'تفعيل أياتا مسبق الدفع (EasyPay)',
    description: 'Streamlined IATA accreditation & settlement onboarding.',
    descriptionAr: 'تسجيل وإعداد ميسر لاعتماد أياتا وآليات التسوية المالية.',
  },
]

const statsStrip = [
  {
    value: '10M+',
    label: 'Tickets Issued',
    labelAr: 'تذكرة مُصدرة',
  },
  {
    value: '500+',
    label: 'Connected Agencies',
    labelAr: 'وكالة سفر مرتبطة',
  },
  {
    value: '99.9%',
    label: 'Uptime',
    labelAr: 'جاهزية التشغيل',
  },
]

export function Flyo2Site({ initialLocale = 'en' }: { initialLocale?: Flyo2Locale }) {
  const [locale] = useState<Flyo2Locale>(initialLocale)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showInquiryForm, setShowInquiryForm] = useState(false)
  const [selectedSolution, setSelectedSolution] = useState<Flyo2SolutionId>('custom-ota')
  const [prefilledMessage, setPrefilledMessage] = useState('')

  const isAr = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [locale, isAr])

  function handleSelectPillar(solutionId: Flyo2SolutionId, title: string) {
    setSelectedSolution(solutionId)
    setPrefilledMessage(`Request onboarding details for: ${title}`)
    setShowInquiryForm(true)
    const target = document.getElementById('contact')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        lang={locale}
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

        {/* 1. Top Navigation Bar (Strict 3-Zone Contract) */}
        <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-[#05070A]/80 backdrop-blur-md">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6">
            <a
              href="#top"
              aria-label="FlyO2.com Home"
              className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
            >
              <Flyo2Logo variant="dark" size="md" />
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-[#38BDF8] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
                >
                  {isAr ? link.labelAr : link.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-3">
              <a
                href="mailto:support@flyo2.com"
                className="hidden shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-5 py-2.5 text-sm font-semibold text-[#05070A] shadow-lg shadow-sky-500/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] md:inline-flex"
              >
                {isAr ? 'ابدأ الآن' : 'Get Started'}
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-white/15 text-slate-100 transition-colors hover:bg-white/10 md:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="size-5" aria-hidden="true" />
                ) : (
                  <Menu className="size-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-white/[0.08] bg-[#070A0F] px-6 py-4 md:hidden">
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-md px-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
                  >
                    {isAr ? link.labelAr : link.label}
                  </a>
                ))}
                <a
                  href="mailto:support@flyo2.com"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-5 text-sm font-semibold text-[#05070A]"
                >
                  {isAr ? 'ابدأ الآن' : 'Get Started'}
                </a>
              </nav>
            </div>
          )}
        </header>

        <main id="top" className="flex-1">
          {/* 2. Hero Section: Split 2-Column Layout with Staggered Entrance */}
          <section className="mx-auto max-w-7xl px-6 pb-16 pt-12 lg:pb-20 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Column: Headline, Subheadline, CTAs & 4-Pillar Infrastructure Grid */}
              <div className="space-y-8 lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <p className="font-mono text-xs font-medium tracking-wide text-[#38BDF8]">
                    {isAr
                      ? 'منظومة أتمتة السفر وأنظمة GDS المؤسسية'
                      : 'Enterprise Travel & GDS Automation Suite'}
                  </p>

                  <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                    {isAr ? (
                      <>
                        من عقود GDS إلى منصات OTA الحية—نحن ندعم{' '}
                        <span className="bg-gradient-to-r from-sky-300 via-[#38BDF8] to-blue-500 bg-clip-text text-transparent">
                          السفر الحديث.
                        </span>
                      </>
                    ) : (
                      <>
                        From GDS contracts to live OTAs—we power{' '}
                        <span className="bg-gradient-to-r from-sky-300 via-[#38BDF8] to-blue-500 bg-clip-text text-transparent">
                          modern travel.
                        </span>
                      </>
                    )}
                  </h1>

                  <p className="max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                    {isAr
                      ? 'بنية أتمتة ذكية مصممة لحلول السفر الحديثة.'
                      : 'Smart automation infrastructure built for modern travel solutions.'}
                  </p>
                </motion.div>

                {/* Primary & Support Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <a
                    href="#solutions"
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-7 text-sm font-bold text-[#05070A] shadow-xl shadow-sky-500/20 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:text-base"
                  >
                    <span>{isAr ? 'استكشف الحلول' : 'Explore Solutions'}</span>
                    <ArrowRight
                      className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    dir="ltr"
                    href="mailto:support@flyo2.com"
                    className="inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/[0.12] bg-slate-900/70 px-6 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-[#38BDF8]/40 hover:text-white sm:text-base"
                  >
                    <Mail className="size-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>support@flyo2.com</span>
                  </a>
                </motion.div>

                {/* 4-Pillar Infrastructure Grid (Sequentially Staggered Dark-Glass Cards) */}
                <div
                  id="solutions"
                  className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-2"
                >
                  {pillars.map((pillar, idx) => {
                    const Icon = pillar.icon
                    const titleText = isAr ? pillar.titleAr : pillar.title
                    const descText = isAr ? pillar.descriptionAr : pillar.description
                    return (
                      <motion.button
                        key={pillar.id}
                        id={pillar.anchorId}
                        type="button"
                        onClick={() => handleSelectPillar(pillar.id, titleText)}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.55,
                          delay: 0.2 + idx * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group flex flex-col items-start rounded-2xl border border-slate-400/15 bg-gradient-to-br from-slate-900/75 to-[#090D18]/90 p-5 text-start backdrop-blur-xl transition-all duration-300 hover:border-[#38BDF8]/45 hover:shadow-[0_0_28px_rgba(56,189,248,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                      >
                        <div
                          className={`mb-3.5 flex size-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${pillar.accentBox} ${pillar.accentText}`}
                        >
                          <Icon className="size-5" aria-hidden="true" />
                        </div>
                        <h3 className="text-sm font-semibold leading-snug text-white">
                          {titleText}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          {descText}
                        </p>
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              {/* Right Column: Interactive Flagship Product Card — "GDS Pro" */}
              <div id="gds-pro" className="lg:col-span-5">
                <Flyo2GdsProShowcase locale={locale} />
              </div>
            </div>
          </section>

          {/* 3A. Lower Stats Strip */}
          <section
            aria-label="Platform metrics"
            className="border-y border-white/[0.08] bg-[#070A10]/85 backdrop-blur-md"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/[0.08] px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
              {statsStrip.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`py-8 ${
                    idx === 0 ? 'sm:pe-8' : idx === 1 ? 'sm:px-8' : 'sm:ps-8'
                  }`}
                >
                  <p
                    dir="ltr"
                    className={`font-mono text-3xl font-semibold tracking-tight text-white tabular-nums sm:text-4xl ${
                      isAr ? 'text-right' : ''
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-slate-400">
                    {isAr ? stat.labelAr : stat.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3B. Bottom Conversion CTA */}
          <section id="contact" className="relative overflow-hidden py-20 lg:py-24">
            <div className="mx-auto max-w-5xl px-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-white/[0.1] bg-gradient-to-br from-[#0F172A]/80 via-[#090D18]/90 to-[#060911]/95 px-6 py-12 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-12 sm:py-14"
              >
                <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {isAr
                    ? 'هل أنت مستعد لتحديث عمليات السفر في وكالتك؟'
                    : 'Ready to modernize your travel operations?'}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {isAr
                    ? 'ابدأ تفعيل منصات الحجز وعقود GDS وأتمتة المكتب وإعداد IATA EasyPay مع فريقنا.'
                    : 'Launch custom OTAs, negotiate Amadeus & Sabre agreements, deploy GDS Pro, or onboard IATA EasyPay.'}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setShowInquiryForm((prev) => !prev)}
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-7 text-sm font-bold text-[#05070A] shadow-xl shadow-sky-500/20 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <span>{isAr ? 'ابدأ الآن' : 'Get Started Now'}</span>
                    <ArrowRight
                      className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href="mailto:support@flyo2.com"
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.04] px-6 text-sm font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/45 hover:text-white"
                  >
                    <Mail className="size-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>
                      {isAr
                        ? 'تواصل مع دعم المؤسسات (support@flyo2.com)'
                        : 'Contact Enterprise Support (support@flyo2.com)'}
                    </span>
                  </a>
                </div>
              </motion.div>
            </div>

            {showInquiryForm && (
              <div className="mt-10">
                <Flyo2Contact
                  locale={locale}
                  selectedSolution={selectedSolution}
                  prefilledMessage={prefilledMessage}
                  onSolutionChange={setSelectedSolution}
                />
              </div>
            )}
          </section>
        </main>

        {/* 3C. Footer */}
        <footer className="border-t border-slate-800/70 bg-[#040609] px-6 py-8 text-xs text-slate-400">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-2">
              <a
                href="#top"
                aria-label="FlyO2.com Home"
                className="inline-flex w-fit items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
              >
                <Flyo2Logo variant="dark" size="sm" />
              </a>
              <p className="text-slate-500">
                © {new Date().getFullYear()} FlyO2.com. All rights reserved.
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-400 transition-colors hover:text-[#38BDF8]"
                >
                  {isAr ? link.labelAr : link.label}
                </a>
              ))}
              <Link
                href={isAr ? '/ar/privacy' : '/privacy'}
                className="text-slate-400 transition-colors hover:text-[#38BDF8]"
              >
                {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </Link>
              <a
                dir="ltr"
                href="mailto:support@flyo2.com"
                className="font-medium text-slate-200 transition-colors hover:text-[#38BDF8]"
              >
                support@flyo2.com
              </a>
            </nav>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}

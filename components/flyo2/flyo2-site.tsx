'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { MotionConfig, motion } from 'motion/react'
import {
  ArrowRight,
  Layers,
  Mail,
  Plane,
  ShieldCheck,
  Target,
} from 'lucide-react'
import { type Flyo2Locale } from './flyo2-data'
import { Flyo2AppPromo } from './flyo2-app-promo'
import { Flyo2GdsProShowcase } from './flyo2-gds-pro-showcase'
import { Flyo2Header } from './flyo2-header'
import { Flyo2OxygenFooter } from './flyo2-oxygen-footer'

const pillars: Array<{
  id: string
  href: string
  anchorId?: string
  icon: typeof Plane
  title: string
  titleAr: string
  description: string
  descriptionAr: string
}> = [
  {
    id: 'custom-ota',
    href: '/ota-solutions',
    icon: Plane,
    title: 'Custom OTA Websites',
    titleAr: 'مواقع الحجز الإلكترونية (OTA)',
    description:
      'Branded flight booking engines with multi-currency checkout & automated ticketing.',
    descriptionAr:
      'محركات حجز طيران بهوية وكالتك مع دفع بمدى والعملات المتعددة وإصدار تذاكر آلي.',
  },
  {
    id: 'gds-workflow',
    href: '/gds-pro',
    icon: Layers,
    title: 'GDS & Agency Workflow Integration',
    titleAr: 'تكامل GDS وأتمتة شغل الوكالة',
    description: 'Seamless API, GDS & mid/back-office connectivity.',
    descriptionAr: 'ربط مباشر بين واجهات API وأنظمة GDS ومكتب الحجز والمحاسبة.',
  },
  {
    id: 'iata-easypay',
    href: '/iata-setup',
    anchorId: 'iata',
    icon: ShieldCheck,
    title: 'Pre-Paid IATA (EasyPay) Setup',
    titleAr: 'تفعيل أياتا مسبق الدفع (EasyPay)',
    description: 'Streamlined IATA accreditation & settlement onboarding.',
    descriptionAr: 'تأسيس واعتماد أياتا وتسوية مالية ميسّرة بدون ضمانات بنكية ثقيلة.',
  },
  {
    id: 'digital-marketing',
    href: '/digital-marketing',
    icon: Target,
    title: 'Digital Marketing',
    titleAr: 'التسويق الرقمي',
    description:
      'Targeted search, social & conversion campaigns tailored for GCC travel agencies.',
    descriptionAr:
      'حملات بحث وسوشيال ميديا موجهة ترفع حجوزات وكالتك في السعودية والخليج.',
  },
]

const statsStrip = [
  {
    value: '50+',
    label: 'Connected Travel Agencies',
    labelAr: 'وكالة سفر متصلة',
  },
  {
    value: '93%',
    label: 'Uptime',
    labelAr: 'جاهزية التشغيل',
  },
  {
    value: '24/7',
    label: 'Support',
    labelAr: 'دعم على مدار الساعة',
  },
  {
    value: 'KSA & UAE',
    label: 'Office',
    labelAr: 'مكاتبنا',
  },
]

export function Flyo2Site({ initialLocale = 'en' }: { initialLocale?: Flyo2Locale }) {
  const [locale, setLocale] = useState<Flyo2Locale>(initialLocale)

  const isAr = locale === 'ar'
  const basePath = isAr ? '/ar' : ''
  const getStartedHref = `${basePath}/get-started`

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar-SA' : 'en'
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [isAr])

  function handleSwitchLocale(next: Flyo2Locale) {
    setLocale(next)
    if (typeof window !== 'undefined') {
      const targetUrl = next === 'ar' ? '/ar' : '/'
      if (window.location.pathname !== targetUrl) {
        window.history.replaceState(null, '', targetUrl)
      }
    }
  }

  return (
    <MotionConfig reducedMotion="user">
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

        {/* 1. Top Navigation Bar */}
        <Flyo2Header
          locale={locale}
          activePage="home"
          onSwitchLocale={handleSwitchLocale}
        />

        <main id="top" className="flex-1">
          {/* 2. Hero Section: Balanced Split Hero + Full-Width 4-Pillar Row */}
          <section className="mx-auto max-w-[1680px] px-4 pb-8 pt-5 sm:px-6 lg:px-10 lg:pb-10 lg:pt-8 xl:px-12">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Left Column: Eyebrow, Headline & Primary CTAs */}
              <div className="space-y-5 lg:col-span-7 lg:space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3 sm:space-y-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38BDF8] sm:text-xs rtl:normal-case rtl:tracking-normal">
                    {isAr
                      ? 'FlyO2.com - تمكين علامتك التجارية في قطاع السفر'
                      : 'FlyO2.com - Empowering Your Travel Brand'}
                  </p>

                  <h1 className="text-balance text-[1.85rem] font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.95rem] lg:leading-[1.1]">
                    {isAr ? (
                      <>
                        بنية أتمتة ذكية مصممة{' '}
                        <span className="bg-gradient-to-r from-sky-300 via-[#38BDF8] to-blue-500 bg-clip-text text-transparent">
                          لحلول السفر الحديثة.
                        </span>
                      </>
                    ) : (
                      <>
                        Smart automation infrastructure built for{' '}
                        <span className="bg-gradient-to-r from-sky-300 via-[#38BDF8] to-blue-500 bg-clip-text text-transparent">
                          modern travel solutions.
                        </span>
                      </>
                    )}
                  </h1>
                </motion.div>

                {/* Primary & Support Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
                >
                  <a
                    href="#solutions"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-6 text-sm font-bold text-[#05070A] shadow-xl shadow-sky-500/20 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto sm:text-base"
                  >
                    <span>{isAr ? 'استكشف الحلول' : 'Explore Solutions'}</span>
                    <ArrowRight
                      className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    dir="ltr"
                    href="mailto:Support@flyO2.com"
                    className="inline-flex h-11 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/[0.12] bg-slate-900/70 px-5 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-[#38BDF8]/40 hover:text-white sm:w-auto sm:text-base"
                  >
                    <Mail className="size-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>Support@flyO2.com</span>
                  </a>
                </motion.div>
              </div>

              {/* Right Column: Interactive Flagship Product Card — "GDS Pro" */}
              <div id="gds-pro" className="lg:col-span-5">
                <Flyo2GdsProShowcase locale={locale} />
              </div>
            </div>

            {/* Full-Width 4-Pillar Infrastructure Row Visible Above the Fold */}
            <div
              id="solutions"
              className="mt-6 grid scroll-mt-20 grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-3.5 lg:mt-8 lg:grid-cols-4"
            >
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon
                const titleText = isAr ? pillar.titleAr : pillar.title
                const descText = isAr ? pillar.descriptionAr : pillar.description
                return (
                  <motion.div
                    key={pillar.id}
                    id={pillar.anchorId}
                    className="h-full"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.2 + idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={`${basePath}${pillar.href}`}
                      className="group flex h-full flex-row items-center justify-start gap-3.5 rounded-xl border border-white/[0.09] bg-[#090E17]/90 px-4 py-3.5 text-start transition-all duration-300 hover:border-[#38BDF8]/40 hover:bg-[#0C121E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:flex-col sm:items-center sm:justify-start sm:gap-0 sm:py-4 sm:text-center"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-gradient-to-b from-white/[0.07] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200 group-hover:border-[#38BDF8]/40 group-hover:bg-[#38BDF8]/10 sm:mb-2.5">
                        <Icon
                          className="size-4.5 text-[#38BDF8] fill-[#38BDF8]/15 transition-transform duration-200 group-hover:scale-105"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-semibold leading-snug text-white">
                          {titleText}
                        </h3>
                        <p className="mt-1 text-xs leading-snug text-slate-400">
                          {descText}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </section>

          {/* 3A. Lower Stats Deck (2x2 on mobile/tablet, 4-column deck on desktop) */}
          <section aria-label="Platform metrics" className="mx-auto max-w-[1680px] px-4 pb-2 sm:px-6 sm:pb-4 lg:px-10 xl:px-12">
            <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#0C121E]/90 to-[#070A11]/95 shadow-[0_16px_44px_rgba(0,0,0,0.4)] backdrop-blur-md lg:grid-cols-4">
              {statsStrip.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center px-3 py-4 text-center transition-colors hover:bg-white/[0.02] sm:px-5 sm:py-6 ${
                    idx === 1 || idx === 3 ? 'border-s border-white/[0.07]' : ''
                  } ${idx >= 2 ? 'border-t border-white/[0.07] lg:border-t-0' : ''} ${
                    idx === 2 ? 'lg:border-s lg:border-white/[0.07]' : ''
                  }`}
                >
                  <p
                    dir="ltr"
                    className="font-display bg-gradient-to-b from-white via-white to-sky-200/80 bg-clip-text text-xl font-semibold tracking-tight text-transparent tabular-nums sm:text-[1.85rem]"
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium leading-tight tracking-wide text-slate-400 sm:mt-1.5 sm:text-[13px]">
                    {isAr ? stat.labelAr : stat.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3B. Bottom Conversion CTA */}
          <section id="contact" className="relative overflow-hidden py-10 sm:py-14 lg:py-16">
            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#0F172A]/80 via-[#090D18]/90 to-[#060911]/95 px-5 py-8 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-10 sm:py-11"
              >
                <h2 className="mx-auto max-w-2xl text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {isAr
                    ? 'هل أنت مستعد لتحديث عمليات السفر في وكالتك؟'
                    : 'Ready to modernize your travel operations?'}
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
                  {isAr
                    ? 'ابدأ تفعيل منصات الحجز، والتسويق الرقمي، وأتمتة GDS Pro، وإعداد IATA EasyPay مع فريقنا.'
                    : 'Launch custom OTAs, scale with Digital Marketing, deploy GDS Pro, or onboard IATA EasyPay.'}
                </p>

                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href={getStartedHref}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-6 text-sm font-bold text-[#05070A] shadow-xl shadow-sky-500/20 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:h-12 sm:w-auto sm:px-7"
                  >
                    <span>{isAr ? 'ابدأ الآن' : 'Get Started Now'}</span>
                    <ArrowRight
                      className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href="mailto:Support@flyO2.com"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 py-2.5 text-center text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/45 hover:text-white sm:h-12 sm:w-auto sm:px-6 sm:text-sm"
                  >
                    <Mail className="size-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                    <span>
                      {isAr
                        ? 'تواصل مع دعم المؤسسات (Support@flyO2.com)'
                        : 'Contact Enterprise Support (Support@flyO2.com)'}
                    </span>
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* 3C. Mobile App Coming Soon Section */}
        <Flyo2AppPromo isAr={isAr} />

        {/* 3D. Support Bar & Multi-Column Ascending Oxygen Bubbles Footer */}
        <Flyo2OxygenFooter isAr={isAr} isHome />
      </div>
    </MotionConfig>
  )
}

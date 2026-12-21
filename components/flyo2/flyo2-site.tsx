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
      'محركات حجز طيران بهويتك مع دفع متعدد العملات وإصدار تذاكر آلي.',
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
      'حملات إعلانية موجهة عبر محركات البحث والمنصات الاجتماعية لوكالات السفر.',
  },
  {
    id: 'gds-workflow',
    href: '/gds-pro',
    icon: Layers,
    title: 'GDS & Agency Workflow Integration',
    titleAr: 'تكامل GDS وأتمتة مسار العمل',
    description: 'Seamless API, GDS & mid/back-office connectivity.',
    descriptionAr: 'ربط سلس عبر واجهات API وأنظمة GDS والمكاتب.',
  },
  {
    id: 'iata-easypay',
    href: '/iata-setup',
    anchorId: 'iata',
    icon: ShieldCheck,
    title: 'Pre-Paid IATA (EasyPay) Setup',
    titleAr: 'تفعيل أياتا مسبق الدفع (EasyPay)',
    description: 'Streamlined IATA accreditation & settlement onboarding.',
    descriptionAr: 'تسجيل وإعداد ميسر لاعتماد أياتا وآليات التسوية المالية.',
  },
]

const statsStrip = [
  {
    value: '50+',
    label: 'Connected Travel Agencies',
    labelAr: 'وكالة سفر مرتبطة',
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
    document.documentElement.lang = locale
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [locale, isAr])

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

        {/* 1. Top Navigation Bar */}
        <Flyo2Header
          locale={locale}
          activePage="home"
          onSwitchLocale={handleSwitchLocale}
        />

        <main id="top" className="flex-1">
          {/* 2. Hero Section: Balanced Split Hero + Full-Width 4-Pillar Row */}
          <section className="mx-auto max-w-7xl px-6 pb-16 pt-12 lg:pb-20 lg:pt-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Eyebrow, Headline, Subheadline & Primary CTAs */}
              <div className="space-y-8 lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8] rtl:normal-case rtl:tracking-normal">
                    {isAr
                      ? 'FlyO2.com - تمكين علامتك التجارية في قطاع السفر'
                      : 'FlyO2.com - Empowering Your Travel Brand'}
                  </p>

                  <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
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
              </div>

              {/* Right Column: Interactive Flagship Product Card — "GDS Pro" */}
              <div id="gds-pro" className="lg:col-span-5">
                <Flyo2GdsProShowcase locale={locale} />
              </div>
            </div>

            {/* Full-Width 4-Pillar Infrastructure Row Below the Hero Fold */}
            <div
              id="solutions"
              className="mt-12 grid scroll-mt-24 grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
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
                      className="group flex h-full flex-col items-center justify-start rounded-xl border border-white/[0.09] bg-[#090E17]/90 px-5 py-6 text-center transition-all duration-300 hover:border-[#38BDF8]/40 hover:bg-[#0C121E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                    >
                      <div className="mb-3.5 flex size-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-gradient-to-b from-white/[0.07] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200 group-hover:border-[#38BDF8]/40 group-hover:bg-[#38BDF8]/10">
                        <Icon
                          className="size-5 text-[#38BDF8] fill-[#38BDF8]/15 transition-transform duration-200 group-hover:scale-105"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-sm font-semibold leading-snug text-white">
                        {titleText}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {descText}
                      </p>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </section>

          {/* 3A. Lower Stats Deck (Aligned 1:1 with the 4-Column Cards Above) */}
          <section aria-label="Platform metrics" className="mx-auto max-w-7xl px-6 pb-4">
            <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#0C121E]/90 to-[#070A11]/95 shadow-[0_16px_44px_rgba(0,0,0,0.4)] backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
              {statsStrip.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center px-5 py-6 text-center transition-colors hover:bg-white/[0.02] ${
                    idx > 0 ? 'border-t border-white/[0.07]' : ''
                  } ${idx === 1 || idx === 3 ? 'sm:border-s sm:border-white/[0.07]' : ''} ${
                    idx < 2 ? 'sm:border-t-0' : 'lg:border-t-0'
                  } ${idx > 0 ? 'lg:border-s lg:border-white/[0.07]' : ''}`}
                >
                  <p
                    dir="ltr"
                    className="font-display bg-gradient-to-b from-white via-white to-sky-200/80 bg-clip-text text-2xl font-semibold tracking-tight text-transparent tabular-nums sm:text-[1.85rem]"
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium tracking-wide text-slate-400 sm:text-[13px]">
                    {isAr ? stat.labelAr : stat.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3B. Bottom Conversion CTA */}
          <section id="contact" className="relative overflow-hidden py-16 lg:py-20">
            <div className="mx-auto max-w-4xl px-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#0F172A]/80 via-[#090D18]/90 to-[#060911]/95 px-6 py-10 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-10 sm:py-12"
              >
                <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {isAr
                    ? 'هل أنت مستعد لتحديث عمليات السفر في وكالتك؟'
                    : 'Ready to modernize your travel operations?'}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {isAr
                    ? 'ابدأ تفعيل منصات الحجز، والتسويق الرقمي، وأتمتة GDS Pro، وإعداد IATA EasyPay مع فريقنا.'
                    : 'Launch custom OTAs, scale with Digital Marketing, deploy GDS Pro, or onboard IATA EasyPay.'}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href={getStartedHref}
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-7 text-sm font-bold text-[#05070A] shadow-xl shadow-sky-500/20 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <span>{isAr ? 'ابدأ الآن' : 'Get Started Now'}</span>
                    <ArrowRight
                      className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </Link>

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
          </section>
        </main>

        {/* 3C. Ascending Oxygen Bubbles Footer */}
        <Flyo2OxygenFooter isAr={isAr} isHome />
      </div>
    </MotionConfig>
  )
}

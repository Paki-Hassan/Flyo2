'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Globe, Headphones, Mail, MessageCircle } from 'lucide-react'
import type { Flyo2SolutionId } from './flyo2-data'
import { Flyo2Logo } from './flyo2-logo'
import { Flyo2OxygenCanvas } from './flyo2-oxygen-canvas'

const footerSolutions = [
  { href: '/ota-solutions', label: 'OTA Website', labelAr: 'موقع OTA' },
  { href: '/gds-pro', label: 'GDS Pro', labelAr: 'GDS Pro' },
  { href: '/iata-setup', label: 'IATA Setup', labelAr: 'إعداد أياتا' },
  { href: '/digital-marketing', label: 'Digital Marketing', labelAr: 'التسويق الرقمي' },
] as const

const footerSocials = [
  {
    name: 'Facebook',
    nameAr: 'فيسبوك',
    icon: '/assets/social/facebook.png',
    href: 'https://facebook.com',
  },
  {
    name: 'TikTok',
    nameAr: 'تيك توك',
    icon: '/assets/social/tiktok.png',
    href: 'https://tiktok.com',
  },
] as const

const footerMarkets = [
  { code: 'SA', name: 'Saudi Arabia', nameAr: 'المملكة العربية السعودية', flag: '/assets/flags/sa.png' },
  { code: 'AE', name: 'United Arab Emirates', nameAr: 'الإمارات العربية المتحدة', flag: '/assets/flags/ae.png' },
  { code: 'KW', name: 'Kuwait', nameAr: 'الكويت', flag: '/assets/flags/kw.png' },
  { code: 'BH', name: 'Bahrain', nameAr: 'البحرين', flag: '/assets/flags/bh.png' },
  { code: 'OM', name: 'Oman', nameAr: 'عُمان', flag: '/assets/flags/om.png' },
  { code: 'QA', name: 'Qatar', nameAr: 'قطر', flag: '/assets/flags/qa.png' },
] as const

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
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#05070A] text-xs text-slate-300">
      {/* Upper Support & Consultation Bar */}
      <div className="border-b border-[#38BDF8]/30 bg-gradient-to-r from-[#091322] via-[#0B1728] to-[#091322]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 px-4 sm:px-6 md:grid-cols-3">
          {/* Column 1: 24/7 Email Support */}
          <div className="flex items-center justify-start gap-3.5 py-5 md:justify-center md:py-6">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
              <Headphones className="size-4.5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400">
                {isAr ? 'تواصل معنا على البريد:' : 'Email support at:'}
              </p>
              <a
                dir="ltr"
                href="mailto:Support@flyO2.com"
                className="font-display text-base font-semibold text-[#38BDF8] transition-colors hover:text-sky-300"
              >
                Support@flyO2.com
              </a>
            </div>
          </div>

          {/* Column 2: WhatsApp Support */}
          <div className="flex items-center justify-start gap-3.5 border-t border-white/[0.08] py-5 md:justify-center md:border-s md:border-t-0 md:py-6">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-400/10 text-emerald-400">
              <MessageCircle className="size-4.5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400">
                {isAr ? 'تواصل عبر واتساب:' : 'WhatsApp support:'}
              </p>
              <a
                dir="ltr"
                href="https://wa.me/966599107939"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-base font-semibold text-white transition-colors hover:text-emerald-300 tabular-nums"
              >
                +966599107939
              </a>
            </div>
          </div>

          {/* Column 3: Direct Consultation Action */}
          <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] py-5 md:justify-center md:border-s md:border-t-0 md:py-6">
            <div className="text-start">
              <p className="text-[11px] font-medium text-slate-400">
                {isAr ? 'ابدأ تفعيل وكالتك الآن:' : 'Launch with FlyO2:'}
              </p>
              <p className="text-xs font-medium text-slate-200">
                {isAr ? 'استشارة وتأسيس فوري' : 'Consultation & onboarding'}
              </p>
            </div>
            <Link
              href={contactHref}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-5 text-xs font-bold text-[#05070A] shadow-lg shadow-sky-500/20 transition-transform hover:scale-[1.02]"
            >
              <span>{isAr ? 'ابدأ الآن' : 'Get Started'}</span>
              <ArrowRight
                className={`size-3.5 ${isAr ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Multi-Column Directory Footer with Ascending Oxygen Bubbles */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#05070A] via-[#060C16] to-[#07182C] px-4 py-12 sm:px-6 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#7DD3FC]/75 to-transparent shadow-[0_0_12px_rgba(56,189,248,0.5)]"
        />

        <Flyo2OxygenCanvas />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
            {/* Column 1: Brand Identity */}
            <div className="col-span-2 flex flex-col justify-between gap-4 sm:col-span-3 lg:col-span-1">
              <div className="space-y-3">
                <Link
                  href={isHome ? '#top' : basePath || '/'}
                  aria-label="FlyO2.com Home"
                  className="inline-flex w-fit items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
                >
                  <Flyo2Logo variant="dark" size="sm" />
                </Link>
                <p className="max-w-xs text-xs leading-relaxed text-slate-400">
                  {isAr
                    ? 'بنية أتمتة ذكية لحلول OTA وأتمتة GDS وتفعيل IATA EasyPay.'
                    : 'Smart automation infrastructure for custom OTAs, GDS workflows, and IATA EasyPay.'}
                </p>
              </div>
              <p className="text-[11px] text-slate-500">
                {isAr
                  ? `© ${new Date().getFullYear()} FlyO2.com. جميع الحقوق محفوظة.`
                  : `© ${new Date().getFullYear()} FlyO2.com. All rights reserved.`}
              </p>
            </div>

            {/* Column 2: Solutions */}
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                {isAr ? 'الحلول' : 'Solutions'}
              </h3>
              <ul className="m-0 mt-3.5 list-none space-y-2.5 p-0">
                {footerSolutions.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`${basePath}${item.href}`}
                      className="inline-flex min-h-[22px] items-center text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                    >
                      {isAr ? item.labelAr : item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                {isAr ? 'القانونية' : 'Legal'}
              </h3>
              <ul className="m-0 mt-3.5 list-none space-y-2.5 p-0">
                <li>
                  <Link
                    href={isAr ? '/ar/terms' : '/terms'}
                    className="inline-flex min-h-[22px] items-center text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                  >
                    {isAr ? 'الشروط والأحكام' : 'Terms & Conditions'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={isAr ? '/ar/privacy' : '/privacy'}
                    className="inline-flex min-h-[22px] items-center text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                  >
                    {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={isAr ? '/ar/dpt' : '/dpt'}
                    className="inline-flex min-h-[22px] items-center text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                  >
                    {isAr ? 'شروط معالجة البيانات (DPT)' : 'Data Processing Terms'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`${basePath}/gds-pro#local-privacy`}
                    className="inline-flex min-h-[22px] items-center text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                  >
                    {isAr ? 'خصوصية معالجة GDS' : 'Local GDS Data Policy'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Support */}
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                {isAr ? 'الدعم' : 'Support'}
              </h3>
              <ul className="m-0 mt-3.5 list-none space-y-2.5 p-0">
                <li>
                  <Link
                    href={isAr ? '/ar/faqs' : '/faqs'}
                    className="inline-flex min-h-[22px] items-center text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                  >
                    {isAr ? 'الأسئلة الشائعة' : 'FAQs'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={contactHref}
                    className="inline-flex min-h-[22px] items-center text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                  >
                    {isAr ? 'تواصل معنا' : 'Contact Us'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`${basePath}/get-started`}
                    className="inline-flex min-h-[22px] items-center text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                  >
                    {isAr ? 'احجز استشارة' : 'Book Consultation'}
                  </Link>
                </li>
                <li>
                  <a
                    dir="ltr"
                    href="mailto:Support@flyO2.com"
                    className="inline-flex min-h-[22px] items-center gap-1.5 text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                  >
                    <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Support@flyO2.com</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: Social Media */}
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                {isAr ? 'التواصل الاجتماعي' : 'Social Media'}
              </h3>
              <ul className="m-0 mt-3.5 list-none space-y-2.5 p-0">
                {footerSocials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[22px] items-center gap-2.5 text-sky-300/90 transition-colors hover:text-[#38BDF8]"
                    >
                      <span className="flex size-[18px] shrink-0 items-center justify-center">
                        <Image
                          src={social.icon}
                          alt={`${social.name} icon`}
                          width={18}
                          height={18}
                          referrerPolicy="no-referrer"
                          className="size-[18px] object-contain"
                        />
                      </span>
                      <span className="leading-none">{isAr ? social.nameAr : social.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 6: Markets (Aligned with Country Flags) */}
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                {isAr ? 'الدول والأسواق' : 'Markets'}
              </h3>
              <ul className="m-0 mt-3.5 list-none space-y-2.5 p-0">
                {footerMarkets.map((market) => (
                  <li key={market.code} className="flex min-h-[22px] items-center gap-2.5 text-slate-300">
                    <span className="flex w-5 shrink-0 items-center justify-center">
                      <Image
                        src={market.flag}
                        alt={`${market.name} flag`}
                        width={20}
                        height={14}
                        referrerPolicy="no-referrer"
                        className="h-[14px] w-[20px] rounded-[2px] object-cover ring-1 ring-white/15"
                      />
                    </span>
                    <span className="leading-snug">{isAr ? market.nameAr : market.name}</span>
                  </li>
                ))}
                <li className="flex min-h-[22px] items-center gap-2.5 text-slate-300">
                  <span className="flex w-5 shrink-0 items-center justify-center text-[#38BDF8]">
                    <Globe className="size-[16px]" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{isAr ? 'حول العالم' : 'Worldwide'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

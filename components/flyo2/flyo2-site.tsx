'use client'

import { useRef, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import cinematicHeroImg from '@/src/assets/images/flyo2_cinematic_hero_1797769667187.jpg'
import cinematicOtaImg from '@/src/assets/images/flyo2_cinematic_ota_1797769668451.jpg'
import gdsWorkflowObsidianImg from '@/src/assets/images/gds_workflow_obsidian_1797770258120.jpg'
import iataEasypayObsidianImg from '@/src/assets/images/iata_easypay_obsidian_1797770258396.jpg'
import {
  flyo2Ecosystem,
  flyo2Faqs,
  flyo2Metrics,
  flyo2Solutions,
  type Flyo2Solution,
  type Flyo2SolutionId,
} from './flyo2-data'
import { Flyo2Blueprint } from './flyo2-blueprint'
import { Flyo2Contact } from './flyo2-contact'
import { Flyo2Logo } from './flyo2-logo'

const navLinks = [
  { href: '#solutions', label: 'Systems' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

const filterOptions: Array<{ id: 'all' | Flyo2SolutionId; label: string }> = [
  { id: 'all', label: 'All Systems' },
  { id: 'custom-ota', label: 'OTA Platform' },
  { id: 'gds-incentives', label: 'GDS Commercials' },
  { id: 'gds-workflow', label: 'Automation & APIs' },
  { id: 'iata-easypay', label: 'IATA EasyPay' },
]

const thesisPillars = [
  {
    index: '01',
    title: 'Owned Domain Storefronts',
    detail: 'Direct multi-currency flight, stay, and transfer ticketing running natively under your agency brand.',
  },
  {
    index: '02',
    title: 'Protected GDS Yield',
    detail: 'Amadeus and Sabre segment contracts structured with clean clawback safeguards and quarterly reviews.',
  },
  {
    index: '03',
    title: 'Pre-Funded BSP Liquidity',
    detail: 'Guided IATA EasyPay onboarding that unlocks daily BSP ticketing without freezing working capital.',
  },
]

const solutionMedia: Partial<
  Record<
    Flyo2SolutionId,
    { src: StaticImageData | string; alt: string; contain?: boolean; bgClass?: string }
  >
> = {
  'custom-ota': {
    src: cinematicOtaImg,
    alt: 'Matte silver laptop on dark basalt showing a glowing global flight route interface',
  },
  'gds-workflow': {
    src: gdsWorkflowObsidianImg,
    alt: 'Passport scanner connected to dark Travel Pro interface with Amadeus and Sabre GDS integration',
    bgClass: 'bg-[#0A0E14]',
  },
  'iata-easypay': {
    src: iataEasypayObsidianImg,
    alt: 'IATA EasyPay brand lockup on dark obsidian studio backdrop',
    bgClass: 'bg-[#05070A]',
  },
}

export function Flyo2Site() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<'all' | Flyo2SolutionId>('all')
  const [openFaq, setOpenFaq] = useState<number>(0)
  const [selectedSolution, setSelectedSolution] = useState<Flyo2SolutionId>('custom-ota')
  const [prefilledMessage, setPrefilledMessage] = useState('')

  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: pageProgress } = useScroll()
  const scaleX = useSpring(pageProgress, { stiffness: 260, damping: 32, restDelta: 0.001 })

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroBgY = useTransform(heroProgress, [0, 1], ['0%', '16%'])
  const heroBgScale = useTransform(heroProgress, [0, 1], [1.03, 1.12])

  function jumpToInquiry(solution: Flyo2SolutionId, message?: string) {
    setSelectedSolution(solution)
    if (message) setPrefilledMessage(message)
    setMobileMenuOpen(false)
    const target = document.getElementById('contact')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const ota = flyo2Solutions[0]
  const incentives = flyo2Solutions[1]
  const workflow = flyo2Solutions[2]
  const easypay = flyo2Solutions[3]
  const focusedSolution: Flyo2Solution | undefined =
    activeFilter === 'all' ? undefined : flyo2Solutions.find((s) => s.id === activeFilter)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#05070A] text-[#F8FAFC]">
        {/* Architectural Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[1.5px] origin-left bg-sky-400"
        />

        {/* Top Bar Contract: Brand wordmark — 4 single-line links — 1 primary action */}
        <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#05070A]/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 lg:px-8">
            <a
              href="#top"
              aria-label="FlyO2.com Home"
              className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            >
              <Flyo2Logo variant="dark" size="md" />
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => jumpToInquiry('custom-ota')}
                className="hidden h-9 items-center whitespace-nowrap shrink-0 rounded-lg bg-white px-4 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 md:inline-flex"
              >
                Request Briefing
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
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
            <div className="border-t border-white/[0.08] bg-[#070A0F] px-5 py-4 md:hidden">
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-md px-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => jumpToInquiry('custom-ota')}
                  className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-white px-5 text-sm font-semibold text-[#05070A] hover:bg-sky-100"
                >
                  Request Briefing
                </button>
              </nav>
            </div>
          )}
        </header>

        <main id="top">
          {/* Act I: Monumental Architectural Hero */}
          <section
            ref={heroRef}
            className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden bg-[#05070A]"
          >
            {/* Parallax Architectural Terminal Backdrop */}
            <motion.div
              style={{ y: heroBgY, scale: heroBgScale }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={cinematicHeroImg}
                alt=""
                fill
                priority
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Measured Cinema Scrims */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070A]/95 via-[#05070A]/75 to-[#05070A]/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/25 to-[#05070A]/55"
            />

            {/* Architectural 4-Column Structural Gridlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mx-auto grid max-w-[1280px] grid-cols-4 px-5 lg:px-8"
            >
              <div className="border-x border-white/[0.05]" />
              <div className="border-r border-white/[0.05]" />
              <div className="border-r border-white/[0.05]" />
              <div className="border-r border-white/[0.05]" />
            </div>

            {/* Subtle Orbital Flight-Corridor Vector Overlay */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 720"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              preserveAspectRatio="xMidYMid slice"
            >
              <path
                d="M-60 610 C 380 410, 880 280, 1520 120"
                stroke="url(#flyo2-arc-1)"
                strokeWidth="1"
              />
              <path
                d="M120 690 C 520 490, 960 360, 1500 220"
                stroke="url(#flyo2-arc-2)"
                strokeWidth="0.75"
                strokeDasharray="4 6"
              />
              <defs>
                <linearGradient id="flyo2-arc-1" x1="0" y1="610" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38BDF8" stopOpacity="0" />
                  <stop offset="0.55" stopColor="#38BDF8" stopOpacity="0.6" />
                  <stop offset="1" stopColor="#E0F2FE" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="flyo2-arc-2" x1="120" y1="690" x2="1440" y2="220" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38BDF8" stopOpacity="0" />
                  <stop offset="0.6" stopColor="#7DD3FC" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Asymmetric Bottom-Weighted Editorial Lockup */}
            <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-end px-5 pb-14 pt-24 lg:px-8 lg:pb-16 lg:pt-28">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-10 lg:grid-cols-12 lg:items-end"
              >
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
                    flyo2.com · Aviation Commerce Infrastructure
                  </p>
                  <h1 className="mt-5 text-balance text-[clamp(2.85rem,6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white">
                    Autonomous infrastructure for modern travel desks
                  </h1>
                </div>

                <div className="lg:col-span-4 lg:pb-1">
                  <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    Custom OTA storefronts, Amadeus &amp; Sabre incentive contracts, automated GDS
                    workflows, and pre-paid IATA EasyPay settlement — unified into one operating
                    stack.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <a
                      href="#solutions"
                      className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                    >
                      <span>Explore Travel Systems</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => jumpToInquiry('custom-ota')}
                      className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-200 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                    >
                      <span>Request Briefing</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom-Anchored Hairline Metric Strip */}
            <div className="relative border-t border-white/[0.08] bg-[#05070A]/80 backdrop-blur-md">
              <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-6 gap-y-6 px-5 py-7 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/[0.08] lg:px-8">
                {flyo2Metrics.map((metric, idx) => (
                  <div key={metric.label} className={idx === 0 ? 'lg:pe-8' : 'lg:px-8'}>
                    <p className="font-mono text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-200">{metric.label}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Act II: Editorial Manifesto / Infrastructure Thesis Band */}
          <section
            aria-labelledby="flyo2-thesis-heading"
            className="border-b border-white/[0.08] bg-[#070A0F]"
          >
            <div className="mx-auto max-w-[1280px] px-5 py-20 lg:px-8 lg:py-24">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
                    01 · Infrastructure Thesis
                  </p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
                    Built for travel agencies, consolidators, and corporate desks operating across
                    the Gulf and global BSP markets.
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <h2
                    id="flyo2-thesis-heading"
                    className="text-balance text-2xl font-semibold leading-[1.16] tracking-tight text-white sm:text-3xl lg:text-[40px]"
                  >
                    Modern travel agencies should never lose margin to manual terminal entry,
                    fragmented storefronts, or locked bank guarantees.
                  </h2>
                </div>
              </div>

              <div className="mt-14 grid divide-y divide-white/[0.08] border-t border-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
                {thesisPillars.map((item, idx) => (
                  <div
                    key={item.index}
                    className={`pt-7 md:pt-8 ${
                      idx === 0 ? 'md:pe-8' : idx === 1 ? 'md:px-8' : 'md:ps-8'
                    }`}
                  >
                    <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
                      {item.index}.
                    </p>
                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Act III: Interactive Four-Pillar Architectural Showcase */}
          <section
            id="solutions"
            aria-labelledby="flyo2-solutions-heading"
            className="mx-auto max-w-[1280px] px-5 py-24 lg:px-8 lg:py-32"
          >
            <div className="flex flex-col gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
                  02 · Core Systems
                </p>
                <h2
                  id="flyo2-solutions-heading"
                  className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.06]"
                >
                  Four commercial and technical pillars built to scale volume
                </h2>
              </div>

              {/* Interactive Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Filter travel systems"
                className="flex w-full gap-1 overflow-x-auto rounded-lg border border-white/10 bg-white/[0.03] p-1 lg:w-fit"
              >
                {filterOptions.map((option) => {
                  const isActive = activeFilter === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(option.id)}
                      className={`relative min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                        isActive ? 'text-[#05070A]' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="flyo2-active-filter"
                          aria-hidden="true"
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0 rounded-md bg-white"
                        />
                      )}
                      <span className="relative z-10">{option.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {focusedSolution ? (
              /* Expanded Widescreen Spotlight Stage */
              <motion.article
                key={focusedSolution.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 grid overflow-hidden rounded-xl border border-white/[0.09] bg-[#0A0E14] lg:grid-cols-12"
              >
                {solutionMedia[focusedSolution.id] && (
                  <div
                    className={`relative min-h-[260px] lg:col-span-5 lg:min-h-[420px] ${
                      solutionMedia[focusedSolution.id]!.bgClass ?? 'bg-[#05070A]'
                    }`}
                  >
                    <Image
                      src={solutionMedia[focusedSolution.id]!.src}
                      alt={solutionMedia[focusedSolution.id]!.alt}
                      fill
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center"
                    />
                  </div>
                )}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:p-12 ${
                    solutionMedia[focusedSolution.id] ? 'lg:col-span-7' : 'lg:col-span-12'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono font-medium text-sky-400 tabular-nums">
                        {focusedSolution.index}.
                      </span>
                      <span>{focusedSolution.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{focusedSolution.timeline}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {focusedSolution.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                      {focusedSolution.description}
                    </p>

                    <div className="mt-8 grid gap-5 border-y border-white/[0.08] py-6 sm:grid-cols-3">
                      {focusedSolution.specs.map((spec) => (
                        <div key={spec.label}>
                          <p className="text-xs font-medium text-slate-400">{spec.label}</p>
                          <p className="mt-1 font-mono text-sm font-medium text-white tabular-nums">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <ul className="mt-7 space-y-3 text-sm text-slate-200">
                      {focusedSolution.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span aria-hidden="true" className="mt-2.5 h-px w-3.5 shrink-0 bg-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() =>
                        jumpToInquiry(focusedSolution.id, `Inquiry: ${focusedSolution.title}`)
                      }
                      className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100"
                    >
                      <span>{focusedSolution.cta}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveFilter('all')}
                      className="ms-auto text-xs font-medium text-slate-400 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                    >
                      View all 4 systems
                    </button>
                  </div>
                </div>
              </motion.article>
            ) : (
              /* Asymmetric Monolithic Architectural Grid */
              <div className="mt-12 grid gap-6 lg:grid-cols-12">
                {/* 01. Custom OTA Websites (7 cols) */}
                <motion.article
                  initial={{ opacity: 1, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#0A0E14] transition-colors hover:border-sky-400/35 lg:col-span-7"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#05070A]">
                    <Image
                      src={cinematicOtaImg}
                      alt={solutionMedia['custom-ota']!.alt}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/35 to-transparent"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-9">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-medium text-sky-400 tabular-nums">
                          {ota.index}.
                        </span>
                        <span>{ota.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ota.timeline}</span>
                      </div>
                      <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-white">
                        {ota.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                        {ota.description}
                      </p>
                      <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5 text-sm text-slate-200">
                        {ota.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => jumpToInquiry(ota.id, `Inquiry: ${ota.title}`)}
                        className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100"
                      >
                        <span>{ota.cta}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>

                {/* 02. Amadeus & Sabre Incentive Contracts — Architectural Steel Panel (5 cols) */}
                <motion.article
                  initial={{ opacity: 1, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-gradient-to-b from-[#0F151F] via-[#0B1018] to-[#0A0E14] p-6 transition-colors hover:border-sky-400/35 sm:p-8 lg:col-span-5 lg:p-9"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono font-medium text-sky-400 tabular-nums">
                        {incentives.index}.
                      </span>
                      <span>{incentives.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{incentives.timeline}</span>
                    </div>
                    <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-white">
                      {incentives.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {incentives.description}
                    </p>

                    {/* Minimalist Segment Yield Curve */}
                    <div className="mt-7 overflow-hidden rounded-lg border border-white/[0.08] bg-[#05070A] p-4">
                      <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                        <span>Segment Yield Progression</span>
                        <span className="text-sky-300">Tiered Rebate Curve</span>
                      </div>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 320 76"
                        fill="none"
                        className="mt-3 h-16 w-full"
                      >
                        <path
                          d="M4 66 C 84 62, 148 44, 212 26 C 254 14, 286 10, 316 8"
                          stroke="#38BDF8"
                          strokeWidth="2"
                        />
                        <path
                          d="M4 66 C 84 62, 148 44, 212 26 C 254 14, 286 10, 316 8 L 316 74 L 4 74 Z"
                          fill="url(#flyo2-yield-fill)"
                        />
                        <defs>
                          <linearGradient id="flyo2-yield-fill" x1="160" y1="8" x2="160" y2="74" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#38BDF8" stopOpacity="0.24" />
                            <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                      {incentives.specs.map((spec) => (
                        <div key={spec.label} className="flex items-baseline justify-between py-3.5">
                          <span className="text-xs font-medium text-slate-400">{spec.label}</span>
                          <span className="font-mono text-sm font-medium text-sky-200 tabular-nums">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                      {incentives.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => jumpToInquiry(incentives.id, `Inquiry: ${incentives.title}`)}
                      className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-white/20 bg-white/[0.06] px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#05070A]"
                    >
                      <span>{incentives.cta}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>

                {/* 03. GDS & Agency Workflow Integration (6 cols) */}
                <motion.article
                  initial={{ opacity: 1, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#0A0E14] transition-colors hover:border-sky-400/35 lg:col-span-6"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#05070A]">
                    <Image
                      src={solutionMedia['gds-workflow']!.src}
                      alt={solutionMedia['gds-workflow']!.alt}
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/30 to-transparent"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-9">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-medium text-sky-400 tabular-nums">
                          {workflow.index}.
                        </span>
                        <span>{workflow.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{workflow.timeline}</span>
                      </div>
                      <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {workflow.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {workflow.description}
                      </p>
                      <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5 text-sm text-slate-200">
                        {workflow.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => jumpToInquiry(workflow.id, `Inquiry: ${workflow.title}`)}
                        className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100"
                      >
                        <span>{workflow.cta}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>

                {/* 04. Pre-Paid IATA (EasyPay) Setup (6 cols) */}
                <motion.article
                  initial={{ opacity: 1, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#0A0E14] transition-colors hover:border-sky-400/35 lg:col-span-6"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#05070A]">
                    <Image
                      src={solutionMedia['iata-easypay']!.src}
                      alt={solutionMedia['iata-easypay']!.alt}
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/30 to-transparent"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-9">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-medium text-sky-400 tabular-nums">
                          {easypay.index}.
                        </span>
                        <span>{easypay.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{easypay.timeline}</span>
                      </div>
                      <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {easypay.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {easypay.description}
                      </p>
                      <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5 text-sm text-slate-200">
                        {easypay.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => jumpToInquiry(easypay.id, `Inquiry: ${easypay.title}`)}
                        className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100"
                      >
                        <span>{easypay.cta}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              </div>
            )}

            {/* Connected Rails Architectural Bar */}
            <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs text-slate-400">Connected networks &amp; rails</p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold tracking-wide text-slate-200">
                {flyo2Ecosystem.map((partner) => (
                  <span key={partner} className="whitespace-nowrap">
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Act IV: Interactive System Architecture Explorer */}
          <Flyo2Blueprint onRequestLayer={jumpToInquiry} />

          {/* Act V: Executive FAQ */}
          <section
            id="faq"
            aria-labelledby="flyo2-faq-heading"
            className="bg-[#070A0F] py-24 lg:py-28"
          >
            <div className="mx-auto grid max-w-[1280px] gap-10 px-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16 lg:px-8">
              <div>
                <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
                  04 · Common questions
                </p>
                <h2
                  id="flyo2-faq-heading"
                  className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                >
                  Answers before you commit
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  Direct details on launch windows, GDS compatibility, EasyPay funding, and desk
                  integration.
                </p>
              </div>

              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {flyo2Faqs.map((faq, index) => {
                  const isOpen = openFaq === index
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                        className="flex w-full items-center justify-between gap-4 py-6 text-start text-base font-medium text-white transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`size-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-sky-400' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-slate-300">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Act VI: Consultation Lead Capture */}
          <Flyo2Contact
            selectedSolution={selectedSolution}
            prefilledMessage={prefilledMessage}
            onSolutionChange={setSelectedSolution}
          />
        </main>

        {/* Quiet Obsidian Footer with Architectural Wordmark Centerpiece */}
        <footer className="border-t border-white/[0.08] bg-[#020305] text-slate-300">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-5 py-14 lg:flex-row lg:items-start lg:justify-between lg:px-8">
            <div className="max-w-sm">
              <a
                href="#top"
                aria-label="FlyO2.com Home"
                className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
              >
                <Flyo2Logo variant="dark" size="lg" showTagline />
              </a>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Aviation commerce infrastructure, GDS commercial advisory, and IATA EasyPay
                onboarding at <span className="text-slate-200">flyo2.com</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-10 text-sm sm:gap-16">
              <div>
                <p className="font-semibold text-white">Platform</p>
                <ul className="mt-3.5 space-y-2.5">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-slate-400 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-white">Contact</p>
                <ul className="mt-3.5 space-y-2.5">
                  <li>
                    <a
                      href="mailto:support@flyo2.com"
                      className="font-mono text-slate-400 transition-colors hover:text-white"
                    >
                      support@flyo2.com
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpToInquiry('custom-ota')}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      Request briefing
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Oversized Architectural Wordmark Band */}
          <div className="border-t border-white/[0.06]">
            <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-end lg:px-8">
              <p
                aria-hidden="true"
                className="font-display select-none text-[clamp(3rem,10vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.045em] text-white"
              >
                Fly<span className="text-sky-400">O</span>
                <span className="text-[0.62em]">2</span>
                <span className="text-[0.42em] font-medium text-slate-500">.com</span>
              </p>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-sky-300"
              >
                <span>Back to top</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="border-t border-white/[0.08]">
            <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
              <p>© {new Date().getFullYear()} Flyo2.com. All rights reserved.</p>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/privacy"
                  className="text-slate-400 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                >
                  Privacy Policy
                </Link>
                <p>Riyadh · English &amp; Arabic Advisory Desk</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}

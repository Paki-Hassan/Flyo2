'use client'

import { useRef, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import cinematicHeroImg from '@/src/assets/images/flyo2_cinematic_hero_1797769667187.jpg'
import cinematicOtaImg from '@/src/assets/images/flyo2_cinematic_ota_1797769668451.jpg'
import cinematicHorizonImg from '@/src/assets/images/flyo2_cinematic_horizon_1797769668612.jpg'
import {
  flyo2Architecture,
  flyo2Ecosystem,
  flyo2Faqs,
  flyo2Metrics,
  flyo2Solutions,
  type Flyo2Solution,
  type Flyo2SolutionId,
} from './flyo2-data'
import { Flyo2Contact } from './flyo2-contact'
import { Flyo2Logo } from './flyo2-logo'

const navLinks = [
  { href: '#solutions', label: 'Solutions' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

const filterOptions: Array<{ id: 'all' | Flyo2SolutionId; label: string }> = [
  { id: 'all', label: 'All Pillars' },
  { id: 'custom-ota', label: 'OTA Platform' },
  { id: 'gds-incentives', label: 'GDS Commercials' },
  { id: 'gds-workflow', label: 'Automation & APIs' },
  { id: 'iata-easypay', label: 'IATA EasyPay' },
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
    src: '/assets/aistudio/image_8f8ea361.png',
    alt: 'Passport scanner connected to Travel Pro laptop with Amadeus and Sabre GDS integration',
    contain: true,
    bgClass: 'bg-gradient-to-b from-[#d8e8fa] to-[#c9def5]',
  },
  'iata-easypay': {
    src: '/assets/aistudio/image_002c8d3f.png',
    alt: 'IATA EasyPay logo',
    contain: true,
    bgClass: 'bg-gradient-to-b from-[#d2dfef] to-[#c4d5e9]',
  },
}

export function Flyo2Site() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<'all' | Flyo2SolutionId>('all')
  const [openFaq, setOpenFaq] = useState<number>(0)
  const [selectedSolution, setSelectedSolution] = useState<Flyo2SolutionId>('custom-ota')
  const [prefilledMessage, setPrefilledMessage] = useState('')

  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroBgY = useTransform(heroProgress, [0, 1], ['0%', '14%'])
  const heroBgScale = useTransform(heroProgress, [0, 1], [1.04, 1.1])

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
      <div className="min-h-screen bg-[#030712] text-[#F8FAFC]">
        {/* Top Bar Contract: Single wordmark — 4 single-line links — 1 primary action */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030712]/80 backdrop-blur-md">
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
                className="hidden h-9 items-center whitespace-nowrap shrink-0 rounded-lg bg-white px-4 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 md:inline-flex"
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
            <div className="border-t border-white/10 bg-[#050A14] px-5 py-4 md:hidden">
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
                  className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-white px-5 text-sm font-semibold text-[#030712] hover:bg-sky-100"
                >
                  Request Briefing
                </button>
              </nav>
            </div>
          )}
        </header>

        <main id="top">
          {/* Full-Bleed Cinematic Hero */}
          <section
            ref={heroRef}
            className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden bg-[#030712]"
          >
            {/* Parallax Atmospheric Backdrop */}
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

            {/* Measured Cinema Scrims for High-Contrast Typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030712]/92 via-[#030712]/62 to-[#030712]/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/15 to-[#030712]/55"
            />

            <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-5 pb-14 pt-20 lg:px-8 lg:pb-16 lg:pt-24">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl"
              >
                <p className="font-mono text-xs font-medium tracking-wide text-sky-300">
                  flyo2.com · Aviation Commerce Infrastructure
                </p>
                <h1 className="mt-5 text-balance text-[clamp(2.75rem,5.5vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em] text-white">
                  Next-generation rails for global travel desks
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Custom OTA storefronts, Amadeus &amp; Sabre incentive contracts, automated GDS
                  workflows, and pre-paid IATA EasyPay settlement — unified into one modern
                  operating stack.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <a
                    href="#solutions"
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    <span>Explore Capabilities</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => jumpToInquiry('custom-ota')}
                    className="inline-flex h-12 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-200 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    <span>Request Briefing</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Bottom-Anchored Full-Width Metric Rail */}
            <div className="relative border-t border-white/15 bg-[#030712]/60 backdrop-blur-sm">
              <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-6 gap-y-6 px-5 py-7 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10 lg:px-8">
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

          {/* Interactive Four-Pillar Showcase */}
          <section
            id="solutions"
            aria-labelledby="flyo2-solutions-heading"
            className="mx-auto max-w-[1280px] px-5 py-24 lg:px-8 lg:py-32"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
                  Core Capabilities
                </p>
                <h2
                  id="flyo2-solutions-heading"
                  className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]"
                >
                  Four commercial and technical pillars built to scale volume
                </h2>
              </div>

              {/* Interactive Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Filter travel solutions"
                className="flex w-full gap-1 overflow-x-auto rounded-lg border border-white/10 bg-white/[0.04] p-1 lg:w-fit"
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
                      className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                        isActive
                          ? 'bg-white text-[#030712]'
                          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {focusedSolution ? (
              /* Expanded Widescreen Spotlight View */
              <motion.article
                key={focusedSolution.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 grid overflow-hidden rounded-2xl border border-white/10 bg-[#081020] lg:grid-cols-12"
              >
                {solutionMedia[focusedSolution.id] && (
                  <div
                    className={`relative min-h-[260px] lg:col-span-5 lg:min-h-[420px] ${
                      solutionMedia[focusedSolution.id]!.bgClass ?? 'bg-[#050A14]'
                    }`}
                  >
                    <Image
                      src={solutionMedia[focusedSolution.id]!.src}
                      alt={solutionMedia[focusedSolution.id]!.alt}
                      fill
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      referrerPolicy="no-referrer"
                      className={
                        solutionMedia[focusedSolution.id]!.contain
                          ? 'object-contain p-8'
                          : 'object-cover'
                      }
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

                    <div className="mt-8 grid gap-5 border-y border-white/10 py-6 sm:grid-cols-3">
                      {focusedSolution.specs.map((spec) => (
                        <div key={spec.label}>
                          <p className="text-xs font-medium text-slate-400">{spec.label}</p>
                          <p className="mt-1 font-mono text-sm font-medium text-white">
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
                      className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100"
                    >
                      <span>{focusedSolution.cta}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveFilter('all')}
                      className="ms-auto text-xs font-medium text-slate-400 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                    >
                      View all 4 pillars
                    </button>
                  </div>
                </div>
              </motion.article>
            ) : (
              /* Asymmetric Cinematic Bento Grid */
              <div className="mt-12 grid gap-6 lg:grid-cols-12">
                {/* 01. Custom OTA Websites (7 cols) */}
                <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#081020] transition-colors hover:border-sky-400/35 lg:col-span-7">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050A14]">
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
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081020] to-transparent"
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
                      <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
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
                        className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100"
                      >
                        <span>{ota.cta}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>

                {/* 02. Amadeus & Sabre Incentive Contracts — Sculptural Steel Panel (5 cols) */}
                <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#0D1A30] via-[#091324] to-[#060C18] p-6 transition-colors hover:border-sky-400/35 sm:p-8 lg:col-span-5 lg:p-9">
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

                    <div className="mt-9 divide-y divide-white/10 border-y border-white/10">
                      {incentives.specs.map((spec) => (
                        <div key={spec.label} className="flex items-baseline justify-between py-4">
                          <span className="text-xs font-medium text-slate-400">{spec.label}</span>
                          <span className="font-mono text-sm font-medium text-sky-200">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <ul className="mt-7 space-y-2.5 text-sm text-slate-200">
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
                      className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-white/20 bg-white/[0.06] px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#030712]"
                    >
                      <span>{incentives.cta}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>

                {/* 03. GDS & Agency Workflow Integration (6 cols) */}
                <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#081020] transition-colors hover:border-sky-400/35 lg:col-span-6">
                  <div
                    className={`relative aspect-[16/9] w-full overflow-hidden ${
                      solutionMedia['gds-workflow']!.bgClass ?? 'bg-[#050A14]'
                    }`}
                  >
                    <Image
                      src={solutionMedia['gds-workflow']!.src}
                      alt={solutionMedia['gds-workflow']!.alt}
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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
                      <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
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
                        className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100"
                      >
                        <span>{workflow.cta}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>

                {/* 04. Pre-Paid IATA (EasyPay) Setup (6 cols) */}
                <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#081020] transition-colors hover:border-sky-400/35 lg:col-span-6">
                  <div
                    className={`relative aspect-[16/9] w-full overflow-hidden ${
                      solutionMedia['iata-easypay']!.bgClass ?? 'bg-[#050A14]'
                    }`}
                  >
                    <Image
                      src={solutionMedia['iata-easypay']!.src}
                      alt={solutionMedia['iata-easypay']!.alt}
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-contain p-8 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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
                      <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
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
                        className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100"
                      >
                        <span>{easypay.cta}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            )}

            {/* Connected Rails Strip */}
            <div className="mt-16 border-t border-white/10 pt-8">
              <p className="font-mono text-xs text-slate-400">Connected networks &amp; rails</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-3 text-sm font-semibold tracking-wide text-slate-200">
                {flyo2Ecosystem.map((partner) => (
                  <span key={partner} className="whitespace-nowrap">
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Cinematic Stratosphere Band & Operational Shift Ledger */}
          <section
            id="architecture"
            aria-labelledby="flyo2-arch-heading"
            className="relative overflow-hidden border-y border-white/10 bg-[#050A14] py-24 lg:py-32"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <Image
                src={cinematicHorizonImg}
                alt=""
                fill
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#050A14]/75 to-[#030712]" />
            </div>

            <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
                  Architecture
                </p>
                <h2
                  id="flyo2-arch-heading"
                  className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]"
                >
                  From legacy fragmentation to unified agency velocity
                </h2>
              </div>

              <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
                {flyo2Architecture.map((row) => (
                  <div
                    key={row.layer}
                    className="grid gap-3 py-6 md:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline md:gap-8"
                  >
                    <p className="font-mono text-xs font-medium text-sky-300">{row.layer}</p>
                    <p className="text-sm text-slate-400">{row.legacy}</p>
                    <p className="text-sm font-medium text-white sm:text-[15px]">{row.flyo2}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Accordion */}
          <section
            id="faq"
            aria-labelledby="flyo2-faq-heading"
            className="bg-[#050A14] py-24 lg:py-28"
          >
            <div className="mx-auto grid max-w-[1280px] gap-10 px-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16 lg:px-8">
              <div>
                <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
                  Common questions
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

              <div className="divide-y divide-white/10 border-y border-white/10">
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

          {/* Consultation Lead Capture */}
          <Flyo2Contact
            selectedSolution={selectedSolution}
            prefilledMessage={prefilledMessage}
            onSolutionChange={setSelectedSolution}
          />
        </main>

        {/* Quiet Obsidian Footer */}
        <footer className="border-t border-white/10 bg-[#02050B] text-slate-300">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-5 py-14 lg:flex-row lg:items-start lg:justify-between lg:px-8">
            <div className="max-w-sm">
              <a
                href="#top"
                aria-label="FlyO2.com Home"
                className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
              >
                <Flyo2Logo variant="dark" size="md" />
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

          <div className="border-t border-white/10">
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

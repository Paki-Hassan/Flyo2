'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { Check, Terminal } from 'lucide-react'
import type { Flyo2Locale } from './flyo2-data'

type GdsNetwork = 'amadeus' | 'sabre'

export function Flyo2GdsProShowcase({ locale = 'en' }: { locale?: Flyo2Locale }) {
  const [network, setNetwork] = useState<GdsNetwork>('amadeus')
  const [isInserted, setIsInserted] = useState(false)
  const [cycle, setCycle] = useState(0)

  const isAr = locale === 'ar'

  useEffect(() => {
    setIsInserted(false)
    const insertTimer = window.setTimeout(() => {
      setIsInserted(true)
    }, 1500)

    const nextCycleTimer = window.setTimeout(() => {
      setCycle((prev) => prev + 1)
    }, 4800)

    return () => {
      window.clearTimeout(insertTimer)
      window.clearTimeout(nextCycleTimer)
    }
  }, [cycle, network])

  function handleInsertClick() {
    setIsInserted(true)
  }

  const commandLine =
    network === 'amadeus' ? '> RP/RUH1A0980/' : '> AA/RUH-SBR-098/'
  const paxLine =
    network === 'amadeus' ? '1.ALOTAIBI/FAHAD MR' : '-1.1ALOTAIBI/FAHAD MR'
  const docsLine =
    network === 'amadeus'
      ? 'SR DOCS YY HK1-P-SAU-G482910-SAU-15JAN90-M-20DEC30'
      : '3DOCS/P/SAU/G482910/SAU/15JAN90/M/20DEC30/ALOTAIBI/FAHAD-1.1'

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-3xl border border-slate-400/20 bg-gradient-to-br from-[#0F172A]/85 via-[#090E1C]/90 to-[#060912]/95 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-5"
    >
      {/* Subtle Ambient Corner Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-20 -top-20 size-52 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -start-16 size-56 rounded-full bg-[#7C3AED]/15 blur-3xl"
      />

      {/* Header: Official 3D GDS Pro Logo */}
      <div className="relative z-10 mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/15 via-blue-600/10 to-violet-600/20 shadow-lg shadow-sky-500/10"
          >
            <Image
              src="/assets/gds-pro-logo.png"
              alt="GDS Pro logo"
              width={38}
              height={38}
              referrerPolicy="no-referrer"
              className="size-9 object-contain drop-shadow-[0_4px_12px_rgba(124,58,237,0.45)]"
            />
          </motion.div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-white">GDS Pro</h2>
              <span aria-hidden="true" className="text-slate-600">-</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                <Image
                  src="/assets/chrome-logo.png"
                  alt="Google Chrome logo"
                  width={14}
                  height={14}
                  referrerPolicy="no-referrer"
                  className="shrink-0"
                />
                <span>{isAr ? 'إضافة Google Chrome' : 'Google Chrome Extension'}</span>
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              {isAr
                ? 'أتمتة الجوازات والهوية الوطنية الخليجية والإقامة بنقرة واحدة'
                : 'Passport, GCC National ID & Iqama ID Automation'}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Terminal + Passport Scanner Window */}
      <div
        dir="ltr"
        className="relative z-10 space-y-3 rounded-2xl border border-white/[0.08] bg-[#090D16] p-3.5 text-left"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <Terminal className="size-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>amadeus-sabre-terminal — live</span>
          </div>
          <span
            className={`font-mono text-[10px] font-medium transition-colors duration-200 ${
              isInserted ? 'text-emerald-300' : 'text-[#38BDF8]'
            }`}
          >
            {isInserted ? 'INSERTED INTO GDS ✓' : 'SCANNING DOCUMENT...'}
          </span>
        </div>

        {/* Saudi e-Passport Cover + Optical Scanner + GDS Terminal Split */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-stretch">
          {/* Optical Scanner Bed & Authentic Saudi e-Passport Cover */}
          <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[162px] items-center justify-center overflow-hidden rounded-l-[5px] rounded-r-xl border border-emerald-500/40 bg-[#0B3B26] shadow-[0_12px_30px_rgba(0,0,0,0.65)] sm:col-span-5 sm:max-w-none">
            <Image
              src="/assets/saudi-passport-cover.png"
              alt="Kingdom of Saudi Arabia biometric e-Passport cover"
              fill
              sizes="(max-width: 640px) 162px, 240px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            {/* Left Booklet Binding Spine Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2 bg-gradient-to-r from-black/55 via-black/15 to-transparent"
            />

            {/* Optical Scanner Corner Reticles */}
            <span aria-hidden="true" className="pointer-events-none absolute left-1 top-1 z-20 size-2.5 border-l-2 border-t-2 border-[#38BDF8]/85" />
            <span aria-hidden="true" className="pointer-events-none absolute right-1 top-1 z-20 size-2.5 rounded-tr border-r-2 border-t-2 border-[#38BDF8]/85" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1 left-1 z-20 size-2.5 border-b-2 border-l-2 border-[#38BDF8]/85" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1 right-1 z-20 size-2.5 rounded-br border-b-2 border-r-2 border-[#38BDF8]/85" />

            {/* Continuous Blue Optical Scanner Beam Sweeping Up & Down */}
            <div
              aria-hidden="true"
              className="flyo2-scanner-beam pointer-events-none absolute inset-x-0 z-20 -translate-y-1/2"
            >
              <div className="h-12 w-full bg-gradient-to-b from-transparent via-[#38BDF8]/30 to-transparent" />
              <div className="absolute inset-x-0 top-1/2 h-[2.5px] -translate-y-1/2 bg-[#7DD3FC] shadow-[0_0_14px_3px_rgba(56,189,248,0.95)]" />
            </div>
          </div>

          {/* Animated Data Beam Arrow */}
          <div className="hidden items-center justify-center sm:col-span-1 sm:flex">
            <svg aria-hidden="true" className="size-5 text-[#38BDF8]" viewBox="0 0 24 24" fill="none">
              <motion.path
                d="M4 12H20M20 12L14 6M20 12L14 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="6 6"
                animate={{ strokeDashoffset: [0, -40] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </div>

          {/* Cryptic GDS Terminal Output */}
          <div className="flex min-h-[136px] flex-col justify-between gap-2.5 rounded-xl border border-slate-800 bg-black/75 p-3 font-mono text-[10.5px] leading-relaxed sm:col-span-6 sm:min-h-[164px]">
            <div className="space-y-1 overflow-hidden">
              <div className="truncate text-slate-400">{commandLine}</div>
              <motion.div
                animate={{ opacity: isInserted ? 1 : 0.3 }}
                transition={{ duration: 0.25 }}
                className="truncate text-sky-300"
              >
                {paxLine}
              </motion.div>
              <motion.div
                animate={{ opacity: isInserted ? 1 : 0.3 }}
                transition={{ duration: 0.25 }}
                className="break-all text-[9.5px] leading-snug text-emerald-400"
              >
                {docsLine}
              </motion.div>
            </div>

            {/* Interactive Insert CTA Button */}
            <motion.button
              type="button"
              onClick={handleInsertClick}
              whileTap={{ scale: 0.95 }}
              animate={isInserted ? { scale: [1, 1.02, 1] } : { scale: 1 }}
              transition={{ duration: 0.2 }}
              className={`flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 font-sans text-[11px] font-semibold shadow-md transition-all ${
                isInserted
                  ? 'border border-emerald-400/35 bg-emerald-500/20 text-emerald-300 shadow-emerald-500/15'
                  : 'bg-gradient-to-r from-[#38BDF8] to-blue-500 text-[#05070A] shadow-sky-500/25 hover:brightness-110'
              }`}
            >
              <span>
                {isInserted
                  ? isAr
                    ? 'تم الإدراج في GDS'
                    : 'Inserted into GDS'
                  : isAr
                    ? 'إدراج في GDS'
                    : 'Insert into GDS'}
              </span>
              <Check className="size-3.5 shrink-0" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Dual GDS Integration Footer Badges */}
      <div className="relative z-10 mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/[0.08] pt-3">
        <span className="text-[11px] font-medium text-slate-400">
          {isAr ? 'مزامنة مباشرة مع:' : 'Direct GDS Sync:'}
        </span>
        <div className="flex items-center gap-2.5" role="tablist" aria-label="GDS Sync Networks">
          <button
            type="button"
            role="tab"
            aria-selected={network === 'amadeus'}
            onClick={() => setNetwork('amadeus')}
            className={`rounded-lg bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-[#005EB8] shadow-sm transition-opacity ${
              network === 'amadeus' ? 'opacity-100 ring-2 ring-[#38BDF8]/60' : 'opacity-80 hover:opacity-100'
            }`}
          >
            amadeus
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={network === 'sabre'}
            onClick={() => setNetwork('sabre')}
            className={`rounded-lg bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-tight text-[#E51937] shadow-sm transition-opacity ${
              network === 'sabre' ? 'opacity-100 ring-2 ring-[#38BDF8]/60' : 'opacity-80 hover:opacity-100'
            }`}
          >
            Sabre
          </button>
        </div>
      </div>
    </motion.div>
  )
}

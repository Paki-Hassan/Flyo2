'use client'

import { useEffect, useState } from 'react'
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
      className="relative overflow-hidden rounded-3xl border border-violet-500/25 bg-gradient-to-br from-[#0F172A]/85 via-[#090D18]/90 to-[#060911]/95 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-7"
    >
      {/* Subtle Top Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-24 size-64 rounded-full bg-[#7C3AED]/20 blur-3xl"
      />

      {/* Header: 3D Geometric Purple + Amadeus Blue + Sabre Red Paper Airplane */}
      <div className="relative z-10 mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-slate-900/90 shadow-lg shadow-violet-600/20"
          >
            <svg
              aria-hidden="true"
              className="size-11"
              viewBox="0 0 64 64"
              fill="none"
            >
              <defs>
                <linearGradient id="flyo2WingViolet" x1="6" y1="30" x2="58" y2="12" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#6D28D9" />
                </linearGradient>
                <linearGradient id="flyo2AmadeusFold" x1="20" y1="45" x2="56" y2="14" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#005EB8" />
                </linearGradient>
                <linearGradient id="flyo2SabreFold" x1="26" y1="48" x2="56" y2="14" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F43F5E" />
                  <stop offset="100%" stopColor="#E51937" />
                </linearGradient>
              </defs>
              {/* Left Outer Wing (Electric Violet #7C3AED) */}
              <polygon points="5,28 58,10 21,36" fill="url(#flyo2WingViolet)" stroke="#C4B5FD" strokeWidth="0.8" />
              {/* Left Inner Fold (Amadeus Blue #005EB8) */}
              <polygon points="21,36 58,10 24,49" fill="url(#flyo2AmadeusFold)" />
              {/* Deep Purple Bottom Spine */}
              <polygon points="24,49 32,41 25,39" fill="#4C1D95" />
              {/* Right Inner Fold (Sabre Red #E51937) */}
              <polygon points="25,39 58,10 31,43" fill="url(#flyo2SabreFold)" />
              {/* Right Outer Wing (#7C3AED) */}
              <polygon points="31,43 58,10 45,54" fill="url(#flyo2WingViolet)" stroke="#C4B5FD" strokeWidth="0.8" />
            </svg>
          </motion.div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-white">GDS Pro</h2>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-mono text-xs font-medium text-violet-300">
                Chrome Extension
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              {isAr
                ? 'أتمتة الجوازات وأوامر الحجز بنقرة واحدة'
                : 'One-Click Passport & PNR Automation'}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Terminal + Passport Scanner Window */}
      <div
        dir="ltr"
        className="relative z-10 space-y-4 rounded-2xl border border-white/[0.08] bg-[#090D16] p-4 text-left"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <Terminal className="size-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>amadeus-sabre-terminal — live</span>
          </div>
          <span
            className={`font-mono text-[10px] font-medium transition-colors duration-200 ${
              isInserted ? 'text-emerald-300' : 'text-[#38BDF8]'
            }`}
          >
            {isInserted ? 'INSERTED INTO GDS ✓' : 'SCANNING MRZ...'}
          </span>
        </div>

        {/* Saudi e-Passport Scanner + Data Beam + GDS Terminal Split */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-stretch">
          {/* Saudi Passport Mini Scanner Card */}
          <div className="relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-xl border border-emerald-500/30 bg-gradient-to-b from-emerald-950 to-emerald-900/80 p-3.5 sm:col-span-5">
            {/* GPU-composited Laser Sweep */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, 144, 0], opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-x-0 top-1.5 h-[2px] bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]"
            />

            <p className="text-[9px] font-semibold uppercase tracking-wider text-amber-300/90">
              Kingdom of Saudi Arabia
            </p>

            <div className="my-auto py-2 text-center">
              <div className="mx-auto flex size-8 items-center justify-center rounded-full border border-amber-300/40 bg-amber-400/15 text-xs font-bold text-amber-300">
                KSA
              </div>
              <p className="mt-1 text-[10px] font-medium text-emerald-200">e-Passport MRZ</p>
            </div>

            <p className="truncate font-mono text-[8.5px] leading-none text-emerald-300/85">
              P&lt;SAUALOTAIBI&lt;&lt;FAHAD&lt;&lt;&lt;
            </p>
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
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </div>

          {/* Cryptic GDS Terminal Output */}
          <div className="flex min-h-[168px] flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-black/75 p-3.5 font-mono text-[10.5px] leading-relaxed sm:col-span-6">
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
                  ? 'border border-emerald-400/35 bg-emerald-500/20 text-emerald-300 shadow-emerald-500/10'
                  : 'bg-gradient-to-r from-[#7C3AED] to-[#38BDF8] text-white shadow-violet-500/20 hover:brightness-110'
              }`}
            >
              <span>{isInserted ? 'Inserted into GDS' : 'Insert into GDS'}</span>
              <Check className="size-3.5 shrink-0" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Dual GDS Integration Footer Badges */}
      <div className="relative z-10 mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
        <span className="text-[11px] font-medium text-slate-400">Direct GDS Sync:</span>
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

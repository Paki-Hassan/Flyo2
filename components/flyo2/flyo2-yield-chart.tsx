'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import type { Flyo2Locale } from './flyo2-data'

const tiers = {
  en: [
    { id: 'q1', quarter: 'Q1', label: 'Baseline', segments: '12,000 segs', index: '+18% yield' },
    { id: 'q2', quarter: 'Q2', label: 'Tier II', segments: '25,000 segs', index: '+29% yield' },
    { id: 'q3', quarter: 'Q3', label: 'Tier III', segments: '42,000 segs', index: '+41% yield' },
    { id: 'q4', quarter: 'Q4', label: 'Enterprise', segments: '65,000+ segs', index: '+54% yield' },
  ],
  ar: [
    { id: 'q1', quarter: 'Q1', label: 'الأساس', segments: '12,000 مقطع', index: '+18% عائد' },
    { id: 'q2', quarter: 'Q2', label: 'الشريحة 2', segments: '25,000 مقطع', index: '+29% عائد' },
    { id: 'q3', quarter: 'Q3', label: 'الشريحة 3', segments: '42,000 مقطع', index: '+41% عائد' },
    { id: 'q4', quarter: 'Q4', label: 'المؤسسات', segments: '65,000+ مقطع', index: '+54% عائد' },
  ],
} as const

const pointCoords = [
  { cx: 36, cy: 62 },
  { cx: 124, cy: 48 },
  { cx: 216, cy: 26 },
  { cx: 304, cy: 10 },
]

export function Flyo2YieldChart({
  locale,
  title,
  tag,
}: {
  locale: Flyo2Locale
  title: string
  tag: string
}) {
  const [activeIdx, setActiveIdx] = useState(2)
  const items = tiers[locale]
  const current = items[activeIdx]

  return (
    <div className="mt-7 overflow-hidden rounded-lg border border-white/[0.08] bg-[#05070A] p-4">
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-slate-400">
        <span>{title}</span>
        <span className="text-sky-300 tabular-nums">{tag}</span>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 320 82"
        fill="none"
        className="mt-3 h-20 w-full overflow-visible"
      >
        <defs>
          <linearGradient id="flyo2-yield-fill-kinetic" x1="160" y1="8" x2="160" y2="78" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="flyo2-yield-beam" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>

        {/* Subtle Hairline Horizon Guides */}
        <line x1="4" y1="26" x2="316" y2="26" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 4" />
        <line x1="4" y1="52" x2="316" y2="52" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 4" />

        {/* Area Fill */}
        <motion.path
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          d="M4 66 C 84 62, 148 44, 212 26 C 254 14, 286 10, 316 8 L 316 78 L 4 78 Z"
          fill="url(#flyo2-yield-fill-kinetic)"
        />

        {/* Animated Kinetic Rebate Curve */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          d="M4 66 C 84 62, 148 44, 212 26 C 254 14, 286 10, 316 8"
          stroke="url(#flyo2-yield-beam)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Active Vertical Drop Hairline */}
        <line
          x1={pointCoords[activeIdx].cx}
          y1={pointCoords[activeIdx].cy}
          x2={pointCoords[activeIdx].cx}
          y2={78}
          stroke="rgba(56, 189, 248, 0.35)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />

        {/* Interactive Node Markers */}
        {pointCoords.map((pt, idx) => {
          const isSelected = idx === activeIdx
          return (
            <g key={items[idx].id}>
              {isSelected && (
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r={7}
                  fill="rgba(56, 189, 248, 0.18)"
                />
              )}
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r={isSelected ? 3.5 : 2.2}
                fill={isSelected ? '#E0F2FE' : '#38BDF8'}
              />
            </g>
          )
        })}
      </svg>

      {/* Interactive Quarter Selector + Tabular Readout */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
        <div className="flex items-center gap-1">
          {items.map((tier, idx) => {
            const isSelected = idx === activeIdx
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                  isSelected
                    ? 'bg-sky-400/20 text-sky-300'
                    : 'text-slate-500 hover:bg-white/[0.05] hover:text-slate-200'
                }`}
              >
                {tier.quarter}
              </button>
            )
          })}
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
          <span className="text-slate-400">{current.segments}</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="font-semibold text-sky-300">{current.index}</span>
        </div>
      </div>
    </div>
  )
}

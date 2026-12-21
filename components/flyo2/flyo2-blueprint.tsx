'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight, Check, Copy, Terminal } from 'lucide-react'
import cinematicHorizonImg from '@/src/assets/images/flyo2_cinematic_horizon_1797769668612.jpg'
import { getFlyo2Content, type Flyo2Locale, type Flyo2SolutionId } from './flyo2-data'

export function Flyo2Blueprint({
  locale,
  onRequestLayer,
}: {
  locale: Flyo2Locale
  onRequestLayer: (solutionId: Flyo2SolutionId, message: string) => void
}) {
  const content = getFlyo2Content(locale)
  const arch = content.architecture
  const isAr = locale === 'ar'

  const [activeId, setActiveId] = useState<string>(arch.layers[2].id)
  const [copied, setCopied] = useState(false)

  const activeLayer = arch.layers.find((layer) => layer.id === activeId) ?? arch.layers[0]

  async function handleCopyProtocol() {
    try {
      await navigator.clipboard.writeText(activeLayer.protocolLines.join('\n'))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="architecture"
      aria-labelledby="flyo2-arch-heading"
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#05070A] py-24 lg:py-32"
    >
      {/* Stratosphere Horizon Backdrop with Subtle Orbital Drift */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.02, 1.07, 1.02], y: [-6, 6, -6] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={cinematicHorizonImg}
          alt=""
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05070A] via-[#05070A]/80 to-[#05070A]" />
      </motion.div>

      {/* Architectural Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto grid max-w-[1280px] grid-cols-4 px-5 lg:px-8"
      >
        <div className="border-x border-white/[0.04]" />
        <div className="border-e border-white/[0.04]" />
        <div className="border-e border-white/[0.04]" />
        <div className="border-e border-white/[0.04]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid gap-8 border-b border-white/[0.08] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
              {arch.eyebrow}
            </p>
            <h2
              id="flyo2-arch-heading"
              className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.12]"
            >
              {arch.heading}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-300 lg:col-span-5">{arch.lead}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Layer Selector Rail */}
          <div
            role="tablist"
            aria-label={arch.tabsAriaLabel}
            className="flex flex-col divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-white/[0.09] bg-[#0A0E14]/90 backdrop-blur-md lg:col-span-5"
          >
            {arch.layers.map((layer) => {
              const isSelected = layer.id === activeLayer.id
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveId(layer.id)
                    setCopied(false)
                  }}
                  className={`group relative flex flex-1 flex-col justify-center px-6 py-5 text-start transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-400 ${
                    isSelected ? 'bg-white/[0.05]' : 'hover:bg-white/[0.025]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="flyo2-layer-active"
                      aria-hidden="true"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 top-0 h-[1.5px] bg-sky-400"
                    />
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        isSelected ? 'text-sky-400' : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    >
                      {layer.index}. {layer.layer}
                    </span>
                    <ArrowRight
                      className={`size-4 transition-transform duration-200 ${
                        isAr ? 'rotate-180' : ''
                      } ${
                        isSelected
                          ? 'translate-x-0 text-sky-400'
                          : 'text-slate-600 opacity-0 group-hover:opacity-100'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`mt-2 text-base font-medium leading-snug ${
                      isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'
                    }`}
                  >
                    {layer.headline}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Active Architectural Inspection Console */}
          <motion.div
            key={`${locale}-${activeLayer.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0A0E14]/95 p-6 backdrop-blur-md sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div>
              <div className="border-b border-white/[0.08] pb-5">
                <p className="font-mono text-xs text-sky-400">
                  {arch.layerWord} {activeLayer.index} - {activeLayer.layer}
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
                  {activeLayer.headline}
                </h3>
              </div>

              {/* Legacy vs FlyO2 Operational Delta */}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs text-slate-500">{arch.legacyLabel}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {activeLayer.legacy}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-sky-400">{arch.executionLabel}</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-white">
                    {activeLayer.flyo2}
                  </p>
                </div>
              </div>

              {/* Protocol / Spec Terminal Block (Always LTR for technical syntax) */}
              <div
                dir="ltr"
                className="mt-7 overflow-hidden rounded-lg border border-white/[0.08] bg-[#05070A] text-left"
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                    <Terminal className="size-3.5 text-sky-400" aria-hidden="true" />
                    <span>{activeLayer.protocolTitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyProtocol}
                    className="inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[11px] text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3 text-sky-400" aria-hidden="true" />
                        <span className="text-sky-300">{arch.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" aria-hidden="true" />
                        <span>{arch.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-sky-100/90">
                  <code>
                    {activeLayer.protocolLines.map((line, i) => (
                      <motion.span
                        key={line}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        className="block"
                      >
                        {line}
                      </motion.span>
                    ))}
                  </code>
                </pre>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-6 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="grid grid-cols-3 gap-6">
                {activeLayer.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-xs text-slate-400">{m.label}</p>
                    <p className="mt-1 font-mono text-sm font-medium text-white tabular-nums">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onRequestLayer(
                    activeLayer.solutionId,
                    `${content.contact.layerPrefix} (${activeLayer.layer}): ${activeLayer.headline}`,
                  )
                }
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100"
              >
                <span>{arch.deployLabel}</span>
                <ArrowRight
                  className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

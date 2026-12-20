'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { Flyo2Logo } from './flyo2-logo'

interface OxygenBubbleSpec {
  left: string
  size: number
  duration: number
  delay: number
  sway: number
}

// Deterministic oxygen bubbles spawning at the footer floor and bursting at the top border
const OXYGEN_BUBBLES: OxygenBubbleSpec[] = [
  { left: '6%', size: 16, duration: 4.0, delay: 0.0, sway: 8 },
  { left: '13%', size: 22, duration: 4.8, delay: 1.2, sway: -10 },
  { left: '20%', size: 14, duration: 3.6, delay: 0.6, sway: 6 },
  { left: '27%', size: 24, duration: 5.1, delay: 2.0, sway: 9 },
  { left: '34%', size: 18, duration: 4.3, delay: 0.4, sway: -9 },
  { left: '41%', size: 26, duration: 5.4, delay: 2.7, sway: 8 },
  { left: '48%', size: 15, duration: 3.8, delay: 1.5, sway: -7 },
  { left: '55%', size: 20, duration: 4.6, delay: 0.2, sway: 10 },
  { left: '62%', size: 25, duration: 5.2, delay: 2.4, sway: -11 },
  { left: '69%', size: 14, duration: 3.7, delay: 1.0, sway: 7 },
  { left: '76%', size: 21, duration: 4.7, delay: 1.9, sway: -8 },
  { left: '83%', size: 17, duration: 4.1, delay: 0.5, sway: 9 },
  { left: '90%', size: 23, duration: 5.0, delay: 2.9, sway: -9 },
  { left: '95%', size: 15, duration: 3.9, delay: 1.3, sway: 6 },
]

export function Flyo2OxygenFooter({
  isAr,
  navLinks,
}: {
  isAr: boolean
  navLinks: ReadonlyArray<{ href: string; label: string; labelAr: string }>
}) {
  return (
    <footer className="relative overflow-hidden border-t border-[#38BDF8]/40 bg-gradient-to-b from-[#040812] via-[#061428] to-[#082A4D] px-6 py-16 text-xs text-slate-300">
      {/* Rising Oxygen Chamber Fill Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.55, 0.9, 0.55],
          scaleY: [0.68, 1, 0.68],
        }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full origin-bottom bg-gradient-to-t from-[#38BDF8]/25 via-[#0EA5E9]/10 to-transparent"
      />

      {/* Luminous Top Border Surface Where Bubbles Burst */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent shadow-[0_0_18px_rgba(56,189,248,0.85)]"
      />

      {/* Bottom-to-Top Rising Oxygen Bubbles + Top-Edge Burst Effects */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {OXYGEN_BUBBLES.map((bubble, idx) => (
          <div
            key={idx}
            style={{ left: bubble.left }}
            className="absolute inset-y-0 w-12 -translate-x-1/2"
          >
            {/* 1. Bubble Rising Track: Spawns cleanly at bottom (92%) and reaches top edge (1%) */}
            <motion.div
              animate={{
                y: ['92%', '52%', '16%', '1%', '1%'],
                x: [0, bubble.sway, -bubble.sway * 0.6, 0, 0],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                times: [0, 0.3, 0.62, 0.78, 1],
                ease: 'linear',
              }}
              className="absolute inset-0 flex items-start justify-center"
            >
              {/* Glassy O2 Sphere: Visible from bottom, swells gently upward, pops right at top */}
              <motion.span
                style={{
                  width: bubble.size,
                  height: bubble.size,
                }}
                animate={{
                  scale: [0.65, 0.9, 1.08, 1.5, 0],
                  opacity: [0, 0.85, 0.92, 1, 0],
                }}
                transition={{
                  duration: bubble.duration,
                  delay: bubble.delay,
                  repeat: Infinity,
                  times: [0, 0.14, 0.72, 0.8, 0.85],
                  ease: 'easeOut',
                }}
                className="rounded-full border-[1.5px] border-[#BAE6FD]/85 bg-[radial-gradient(circle_at_30%_28%,rgba(240,249,255,0.85),rgba(56,189,248,0.28)_55%,rgba(14,165,233,0.08))] shadow-[inset_0_0_10px_rgba(224,242,254,0.6),0_0_16px_rgba(56,189,248,0.4)]"
              />
            </motion.div>

            {/* 2. Burst Shockwave Ring right when touching Footer Top Edge */}
            <motion.span
              style={{
                width: bubble.size * 1.8,
                height: bubble.size * 0.85,
              }}
              animate={{
                scale: [0.2, 0.2, 1.5, 2.2],
                opacity: [0, 0, 0.95, 0],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                times: [0, 0.78, 0.86, 0.98],
                ease: 'easeOut',
              }}
              className="absolute left-1/2 top-[4px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#E0F2FE] shadow-[0_0_16px_rgba(125,211,252,0.9)]"
            />

            {/* 3. Radial Burst Droplets Splashing Left, Right & Downward from Top Edge */}
            <motion.span
              animate={{
                x: [0, 0, -16, -24],
                y: [2, 2, 10, 18],
                scale: [0, 0, 1.2, 0],
                opacity: [0, 0, 1, 0],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                times: [0, 0.79, 0.87, 0.98],
                ease: 'easeOut',
              }}
              className="absolute left-1/2 top-[3px] size-1.5 rounded-full bg-[#E0F2FE] shadow-[0_0_8px_#38BDF8]"
            />
            <motion.span
              animate={{
                x: [0, 0, 16, 24],
                y: [2, 2, 10, 18],
                scale: [0, 0, 1.2, 0],
                opacity: [0, 0, 1, 0],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                times: [0, 0.79, 0.87, 0.98],
                ease: 'easeOut',
              }}
              className="absolute left-1/2 top-[3px] size-1.5 rounded-full bg-[#7DD3FC] shadow-[0_0_8px_#38BDF8]"
            />
            <motion.span
              animate={{
                x: [0, 0, -8, -12],
                y: [2, 2, 14, 24],
                scale: [0, 0, 1, 0],
                opacity: [0, 0, 0.95, 0],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                times: [0, 0.79, 0.87, 0.98],
                ease: 'easeOut',
              }}
              className="absolute left-1/2 top-[4px] size-1 rounded-full bg-[#BAE6FD]"
            />
            <motion.span
              animate={{
                x: [0, 0, 8, 12],
                y: [2, 2, 14, 24],
                scale: [0, 0, 1, 0],
                opacity: [0, 0, 0.95, 0],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                times: [0, 0.79, 0.87, 0.98],
                ease: 'easeOut',
              }}
              className="absolute left-1/2 top-[4px] size-1 rounded-full bg-[#38BDF8]"
            />
          </div>
        ))}
      </div>

      {/* Crisp Interactive Footer Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-2">
          <a
            href="#top"
            aria-label="FlyO2.com Home"
            className="inline-flex w-fit items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
          >
            <Flyo2Logo variant="dark" size="sm" />
          </a>
          <p className="text-slate-300">
            © {new Date().getFullYear()} FlyO2.com. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-200 transition-colors hover:text-[#38BDF8]"
            >
              {isAr ? link.labelAr : link.label}
            </a>
          ))}
          <Link
            href={isAr ? '/ar/privacy' : '/privacy'}
            className="text-slate-200 transition-colors hover:text-[#38BDF8]"
          >
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </Link>
          <a
            dir="ltr"
            href="mailto:support@flyo2.com"
            className="font-medium text-white transition-colors hover:text-[#38BDF8]"
          >
            support@flyo2.com
          </a>
        </nav>
      </div>
    </footer>
  )
}

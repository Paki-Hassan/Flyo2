import { useId } from 'react'

interface Flyo2LogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg' | 'hero'
  showTagline?: boolean
}

const sizeTokens = {
  sm: {
    word: 'text-[22px]',
    svg: 'h-[24px] w-[27px]',
    oMargin: '-ml-[1px] -mr-[2px]',
    tagline: 'mt-1.5 text-[9.5px] tracking-[0.26em]',
  },
  md: {
    word: 'text-[26px]',
    svg: 'h-[29px] w-[32px]',
    oMargin: '-ml-[1px] -mr-[3px]',
    tagline: 'mt-1.5 text-[9.5px] tracking-[0.26em]',
  },
  lg: {
    word: 'text-[32px]',
    svg: 'h-[36px] w-[40px]',
    oMargin: '-ml-[1px] -mr-[4px]',
    tagline: 'mt-1.5 text-[10px] tracking-[0.26em]',
  },
  hero: {
    word: 'text-[clamp(2.85rem,8vw,6.25rem)]',
    svg: 'h-[1.08em] w-[1.2em]',
    oMargin: '-ml-[0.02em] -mr-[0.08em]',
    tagline: 'mt-3 text-[11px] sm:text-xs tracking-[0.28em]',
  },
} as const

export function Flyo2Logo({
  variant = 'dark',
  size = 'md',
  showTagline = false,
}: Flyo2LogoProps) {
  const uid = useId().replace(/:/g, '')
  const ringGradId = `flyo2-ring-${uid}`
  const jetGradId = `flyo2-jet-${uid}`

  const isDark = variant === 'dark'
  const textColor = isDark ? 'text-[#F8FAFC]' : 'text-[#0F243E]'
  const domainColor = isDark ? 'text-slate-400' : 'text-slate-500'
  const taglineColor = isDark ? 'text-slate-400' : 'text-slate-500'
  const glowClass = isDark ? 'drop-shadow-[0_0_10px_rgba(56,189,248,0.28)]' : ''

  const tokens = sizeTokens[size]

  return (
    <span dir="ltr" className="inline-flex shrink-0 select-none flex-col items-start" aria-hidden="true">
      <span
        className={`font-display inline-flex items-baseline whitespace-nowrap leading-none tracking-[-0.04em] ${tokens.word}`}
      >
        <span className={`font-bold ${textColor}`}>Fly</span>

        {/* Precision O-Ring + Ascending Contrail & Swept Jet Emblem */}
        <svg
          viewBox="0 0 40 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`inline-block shrink-0 self-center translate-y-[1px] overflow-visible ${tokens.svg} ${tokens.oMargin} ${glowClass}`}
        >
          <defs>
            <linearGradient id={ringGradId} x1="6" y1="29" x2="29" y2="8" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isDark ? '#0284C7' : '#0369A1'} />
              <stop offset="55%" stopColor={isDark ? '#38BDF8' : '#0EA5E9'} />
              <stop offset="100%" stopColor={isDark ? '#7DD3FC' : '#38BDF8'} />
            </linearGradient>
            <linearGradient id={jetGradId} x1="12" y1="25" x2="36" y2="2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isDark ? '#0EA5E9' : '#0284C7'} />
              <stop offset="60%" stopColor={isDark ? '#38BDF8' : '#0EA5E9'} />
              <stop offset="100%" stopColor={isDark ? '#E0F2FE' : '#0369A1'} />
            </linearGradient>
          </defs>

          {/* Open-arc O with clean negative-space flight corridor at upper-right */}
          <path
            d="M 26.27 14.07 A 10.5 10.5 0 1 1 21.93 9.73"
            stroke={`url(#${ringGradId})`}
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          {/* Tapered ascending contrail slicing through the O */}
          <path
            d="M 11.2 25.8 C 15.4 18.6, 20.6 13.6, 27.6 8.6 L 28.6 9.8 C 22.0 14.8, 16.8 19.4, 11.2 25.8 Z"
            fill={`url(#${jetGradId})`}
          />

          {/* Ascending swept-wing aircraft silhouette */}
          <g transform="translate(31.5, 6.2) rotate(46)">
            <path
              d="M 0 -6.2 C 0.8 -4.8, 1.0 -3.4, 1.0 -2.0 L 6.0 1.3 L 6.0 2.5 L 1.0 0.7 L 0.75 3.7 L 2.9 5.2 L 2.9 6.0 L 0 4.9 L -2.9 6.0 L -2.9 5.2 L -0.75 3.7 L -1.0 0.7 L -6.0 2.5 L -6.0 1.3 L -1.0 -2.0 C -1.0 -3.4, -0.8 -4.8, 0 -6.2 Z"
              fill={`url(#${jetGradId})`}
            />
          </g>
        </svg>

        <span className={`font-bold text-[0.62em] leading-none translate-y-[0.18em] ${textColor}`}>
          2
        </span>
        <span
          className={`ml-[1.5px] font-medium text-[0.44em] tracking-[-0.01em] translate-y-[0.15em] ${domainColor}`}
        >
          .com
        </span>
      </span>

      {showTagline && (
        <span
          className={`font-medium uppercase leading-none ${tokens.tagline} ${taglineColor}`}
        >
          Travel Tech · Flights &amp; More
        </span>
      )}
    </span>
  )
}

import { Plane } from 'lucide-react'

interface Flyo2LogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md'
}

export function Flyo2Logo({ variant = 'dark', size = 'md' }: Flyo2LogoProps) {
  const isDark = variant === 'dark'
  const textColor = isDark ? 'text-white' : 'text-[#08121E]'
  const domainColor = isDark ? 'text-slate-400' : 'text-slate-500'
  const ringBorder = isDark ? 'border-sky-400' : 'border-sky-500'
  const planeColor = isDark ? 'text-sky-400' : 'text-[#1348B8]'
  const cutoutBg = isDark ? 'bg-[#030712]' : 'bg-white'

  const wordSize = size === 'sm' ? 'text-[22px]' : 'text-[26px]'
  const ringSize = size === 'sm' ? 'size-[19px] border-[2.75px]' : 'size-[22px] border-[3px]'
  const planeSize = size === 'sm' ? 'size-3' : 'size-3.5'

  return (
    <span
      className={`inline-flex shrink-0 select-none items-baseline whitespace-nowrap leading-none tracking-[-0.04em] ${wordSize}`}
      aria-hidden="true"
    >
      <span className={`font-bold ${textColor}`}>Fly</span>
      <span
        className={`relative mx-[1.5px] inline-flex shrink-0 items-center justify-center self-center rounded-full ${ringSize} ${ringBorder} translate-y-[0.5px]`}
      >
        <span
          className={`absolute -right-[5px] -top-[5px] inline-flex items-center justify-center rounded-full p-[1.5px] ${cutoutBg}`}
        >
          <Plane
            className={`${planeSize} -rotate-12 ${planeColor}`}
            strokeWidth={2.4}
            fill="currentColor"
            aria-hidden="true"
          />
        </span>
      </span>
      <span className={`text-[0.66em] font-bold leading-none translate-y-[0.24em] ${textColor}`}>
        2
      </span>
      <span className={`ml-[1px] text-[0.44em] font-medium tracking-[-0.01em] translate-y-[0.2em] ${domainColor}`}>
        .com
      </span>
    </span>
  )
}

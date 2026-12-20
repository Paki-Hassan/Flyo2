import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] w-full items-center justify-center bg-[#030712] p-8"
      aria-busy="true"
      aria-live="polite"
    >
      <Loader2 className="size-7 animate-spin text-sky-400" aria-hidden="true" />
      <span className="sr-only">Loading FlyO2</span>
    </div>
  )
}

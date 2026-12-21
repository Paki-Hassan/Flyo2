'use client'

import { useEffect, useRef } from 'react'

interface Bubble {
  x: number
  baseX: number
  y: number
  r: number
  vy: number
  swayAmp: number
  swayFreq: number
  phase: number
  alpha: number
}

interface BurstRing {
  x: number
  y: number
  r: number
  maxR: number
  life: number
  maxLife: number
}

interface Droplet {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  life: number
  maxLife: number
}

export function Flyo2OxygenCanvas({
  compact = false,
}: {
  compact?: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = container.clientWidth
    let height = container.clientHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = container.clientWidth
      height = container.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const observer = new ResizeObserver(resize)
    observer.observe(container)

    const bubbles: Bubble[] = []
    const rings: BurstRing[] = []
    const droplets: Droplet[] = []

    const maxBubbles = compact ? 20 : 26
    const spawnInterval = compact ? 20 : 16

    const spawnBubble = (startY?: number) => {
      const r = compact ? 2.8 + Math.random() * 4.5 : 4 + Math.random() * 7.5
      const x = 24 + Math.random() * Math.max(40, width - 48)
      const vy = compact
        ? 0.18 + Math.random() * 0.22 + (r / 8) * 0.1
        : 0.22 + Math.random() * 0.32 + (r / 12) * 0.18

      bubbles.push({
        x,
        baseX: x,
        y: startY ?? height + r + Math.random() * 6,
        r,
        vy,
        swayAmp: compact ? 2 + Math.random() * 4.5 : 3 + Math.random() * 7,
        swayFreq: 0.01 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        alpha: compact ? 0.6 + Math.random() * 0.3 : 0.65 + Math.random() * 0.3,
      })
    }

    const triggerBurst = (x: number, r: number) => {
      rings.push({
        x,
        y: 2,
        r: r * 0.55,
        maxR: r * (compact ? 2.4 : 2.8) + 5,
        life: 0,
        maxLife: compact ? 28 : 34,
      })

      const count = (compact ? 5 : 6) + Math.floor(Math.random() * 4)
      for (let i = 0; i < count; i++) {
        const spread = (i / (count - 1) - 0.5) * Math.PI * 0.92
        const speed = (compact ? 0.5 : 0.7) + Math.random() * (compact ? 0.9 : 1.3)
        droplets.push({
          x,
          y: 3,
          vx: Math.sin(spread) * speed * 1.35,
          vy: Math.abs(Math.cos(spread)) * speed * 0.65 + 0.15,
          r: (compact ? 0.85 : 1.0) + Math.random() * 1.2,
          life: 0,
          maxLife: (compact ? 24 : 30) + Math.floor(Math.random() * 10),
        })
      }
    }

    const seedCount = compact ? 12 : 16
    for (let i = 0; i < seedCount; i++) {
      spawnBubble(height * (0.2 + Math.random() * 0.8))
    }

    let rafId = 0
    let frame = 0

    const tick = () => {
      frame += 1
      ctx.clearRect(0, 0, width, height)

      if (frame % spawnInterval === 0 && bubbles.length < maxBubbles) {
        spawnBubble()
      }

      // Subtle bottom oxygen source glow
      const glowHeight = compact ? 22 : 38
      const bottomGlow = ctx.createLinearGradient(0, height - glowHeight, 0, height)
      bottomGlow.addColorStop(0, 'rgba(56, 189, 248, 0)')
      bottomGlow.addColorStop(1, `rgba(56, 189, 248, ${compact ? 0.1 : 0.14})`)
      ctx.fillStyle = bottomGlow
      ctx.fillRect(0, height - glowHeight, width, glowHeight)

      // Update & draw rising O2 bubbles
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i]
        b.y -= b.vy
        b.phase += b.swayFreq
        b.x = b.baseX + Math.sin(b.phase) * b.swayAmp

        // Hit the upper end and burst
        if (b.y <= b.r + 1.5) {
          triggerBurst(b.x, b.r)
          bubbles.splice(i, 1)
          continue
        }

        const spawnFade = Math.min(1, Math.max(0.15, (height - b.y + 8) / (compact ? 18 : 26)))
        const a = b.alpha * spawnFade

        const grad = ctx.createRadialGradient(
          b.x - b.r * 0.3,
          b.y - b.r * 0.3,
          b.r * 0.1,
          b.x,
          b.y,
          b.r,
        )
        grad.addColorStop(0, `rgba(224, 242, 254, ${0.38 * a})`)
        grad.addColorStop(0.55, `rgba(56, 189, 248, ${0.18 * a})`)
        grad.addColorStop(1, `rgba(125, 211, 252, ${0.42 * a})`)

        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()

        ctx.lineWidth = compact ? 1.0 : 1.15
        ctx.strokeStyle = `rgba(186, 230, 253, ${0.85 * a})`
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(b.x - b.r * 0.34, b.y - b.r * 0.34, Math.max(0.85, b.r * 0.22), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(240, 249, 255, ${0.9 * a})`
        ctx.fill()
      }

      // Draw upper-edge burst shockwave ripples & flash
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i]
        ring.life += 1
        const t = ring.life / ring.maxLife
        if (t >= 1) {
          rings.splice(i, 1)
          continue
        }

        const ease = 1 - Math.pow(1 - t, 2)
        const rx = ring.r + (ring.maxR - ring.r) * ease
        const ry = rx * 0.36
        const alpha = (1 - t) * 0.9

        const flash = ctx.createRadialGradient(ring.x, 1, 0, ring.x, 1, rx * 1.1)
        flash.addColorStop(0, `rgba(186, 230, 253, ${alpha * 0.65})`)
        flash.addColorStop(1, 'rgba(56, 189, 248, 0)')
        ctx.fillStyle = flash
        ctx.fillRect(ring.x - rx * 1.2, 0, rx * 2.4, rx * 0.9)

        ctx.beginPath()
        ctx.ellipse(ring.x, 3, rx, ry, 0, 0, Math.PI * 2)
        ctx.lineWidth = (compact ? 1.15 : 1.4) * (1 - t * 0.5)
        ctx.strokeStyle = `rgba(186, 230, 253, ${alpha})`
        ctx.stroke()
      }

      // Update & draw splashing burst droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i]
        d.life += 1
        const t = d.life / d.maxLife
        if (t >= 1) {
          droplets.splice(i, 1)
          continue
        }

        d.x += d.vx
        d.y += d.vy
        d.vy += 0.06

        const alpha = 1 - t
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r * (1 - t * 0.45), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(186, 230, 253, ${alpha * 0.95})`
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [compact])

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}

'use client'

import { useEffect, useRef } from 'react'

type BubbleKind = 'o2' | 'round'

interface Bubble {
  kind: BubbleKind
  x: number
  baseX: number
  y: number
  size: number
  vy: number
  swayAmp: number
  swayFreq: number
  phase: number
  wobblePhase: number
  wobbleFreq: number
  rotation: number
  rotAmp: number
  alpha: number
  trailCooldown: number
}

interface MicroBubble {
  x: number
  baseX: number
  y: number
  r: number
  vy: number
  swayAmp: number
  swayFreq: number
  phase: number
  alpha: number
  life?: number
  maxLife?: number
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

interface SpriteBank {
  o2: HTMLImageElement | null
  round: HTMLImageElement | null
}

function loadSprite(src: string): HTMLImageElement {
  const img = new window.Image()
  img.decoding = 'async'
  img.src = src
  return img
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

    const sprites: SpriteBank = {
      o2: loadSprite('/assets/bubbles/o2-glass.png?v=2'),
      round: loadSprite('/assets/bubbles/bubble-round.png?v=2'),
    }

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
    const microBubbles: MicroBubble[] = []
    const rings: BurstRing[] = []
    const droplets: Droplet[] = []

    const maxBubbles = compact ? 15 : 22
    const maxMicro = compact ? 28 : 56
    const spawnInterval = compact ? 26 : 18
    const microSpawnInterval = compact ? 11 : 6

    const countO2 = () => bubbles.filter((b) => b.kind === 'o2').length

    const spawnBubble = (startY?: number, forcedKind?: BubbleKind) => {
      let kind: BubbleKind = forcedKind ?? 'round'
      if (!forcedKind) {
        const o2Limit = compact ? 2 : 5
        const roll = Math.random()
        if (roll < 0.3 && countO2() < o2Limit) {
          kind = 'o2'
        } else {
          kind = 'round'
        }
      }

      let size: number
      let vy: number
      let alpha: number
      let rotAmp: number

      if (kind === 'o2') {
        size = compact ? 20 + Math.random() * 10 : 34 + Math.random() * 24
        vy = compact ? 0.16 + Math.random() * 0.14 : 0.2 + Math.random() * 0.22
        alpha = compact ? 0.72 + Math.random() * 0.2 : 0.8 + Math.random() * 0.18
        rotAmp = 0.08 + Math.random() * 0.06
      } else {
        size = compact ? 7 + Math.random() * 8 : 10 + Math.random() * 15
        vy = compact ? 0.2 + Math.random() * 0.22 : 0.24 + Math.random() * 0.32
        alpha = compact ? 0.6 + Math.random() * 0.28 : 0.68 + Math.random() * 0.26
        rotAmp = 0.06 + Math.random() * 0.05
      }

      const margin = Math.max(24, size * 0.65)
      const x = margin + Math.random() * Math.max(40, width - margin * 2)

      bubbles.push({
        kind,
        x,
        baseX: x,
        y: startY ?? height + size * 0.6 + Math.random() * 8,
        size,
        vy,
        swayAmp: compact ? 2.5 + Math.random() * 5 : 4 + Math.random() * 10,
        swayFreq: 0.008 + Math.random() * 0.011,
        phase: Math.random() * Math.PI * 2,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleFreq: 0.032 + Math.random() * 0.025,
        rotation: (Math.random() - 0.5) * 0.45,
        rotAmp,
        alpha,
        trailCooldown: 10 + Math.floor(Math.random() * 16),
      })
    }

    const spawnMicroBubble = (
      startX?: number,
      startY?: number,
      isTrail = false,
    ) => {
      if (microBubbles.length >= maxMicro + (isTrail ? 16 : 0)) return
      const r = isTrail
        ? 0.9 + Math.random() * (compact ? 1.4 : 2.1)
        : 0.8 + Math.random() * (compact ? 1.9 : 2.8)
      const x = startX ?? 12 + Math.random() * Math.max(24, width - 24)
      microBubbles.push({
        x,
        baseX: x,
        y: startY ?? height + r + Math.random() * 8,
        r,
        vy: isTrail
          ? 0.08 + Math.random() * 0.16
          : 0.16 + Math.random() * 0.28 + r * 0.04,
        swayAmp: isTrail ? 1 + Math.random() * 2.5 : 2 + Math.random() * 6,
        swayFreq: 0.014 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        alpha: isTrail ? 0.5 + Math.random() * 0.4 : 0.42 + Math.random() * 0.48,
        ...(isTrail
          ? { life: 0, maxLife: 70 + Math.floor(Math.random() * 55) }
          : {}),
      })
    }

    const triggerBurst = (x: number, r: number, isO2 = false) => {
      rings.push({
        x,
        y: 2,
        r: r * 0.45,
        maxR: r * (compact ? 2.1 : 2.5) + (isO2 ? 10 : 5),
        life: 0,
        maxLife: compact ? 28 : 36,
      })

      const count = (isO2 ? 8 : compact ? 5 : 6) + Math.floor(Math.random() * 4)
      for (let i = 0; i < count; i++) {
        const spread = (i / (count - 1) - 0.5) * Math.PI * 0.94
        const speed = (compact ? 0.5 : 0.72) + Math.random() * (isO2 ? 1.5 : 1.15)
        droplets.push({
          x,
          y: 3,
          vx: Math.sin(spread) * speed * 1.35,
          vy: Math.abs(Math.cos(spread)) * speed * 0.62 + 0.16,
          r: (compact ? 0.85 : 1.05) + Math.random() * (isO2 ? 1.7 : 1.25),
          life: 0,
          maxLife: (compact ? 24 : 32) + Math.floor(Math.random() * 12),
        })
      }
    }

    const drawGlossyMicro = (
      x: number,
      y: number,
      r: number,
      alpha: number,
      stretchY = 1,
    ) => {
      ctx.save()
      ctx.translate(x, y)
      if (stretchY !== 1) ctx.scale(1, stretchY)

      // Dark glassy core with cyan refractive rim
      const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.34, r * 0.08, 0, 0, r)
      grad.addColorStop(0, `rgba(240, 249, 255, ${0.42 * alpha})`)
      grad.addColorStop(0.55, `rgba(56, 189, 248, ${0.14 * alpha})`)
      grad.addColorStop(1, `rgba(186, 230, 253, ${0.6 * alpha})`)

      ctx.beginPath()
      ctx.arc(0, 0, r, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()

      ctx.lineWidth = r > 1.8 ? 0.9 : 0.65
      ctx.strokeStyle = `rgba(224, 242, 254, ${0.78 * alpha})`
      ctx.stroke()

      // Crisp specular glint
      ctx.beginPath()
      ctx.arc(-r * 0.32, -r * 0.34, Math.max(0.45, r * 0.28), 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * alpha})`
      ctx.fill()

      ctx.restore()
    }

    // Seed initial scene so the header/footer immediately feels alive
    const seedO2 = compact ? 2 : 4
    for (let i = 0; i < seedO2; i++) {
      spawnBubble(height * (0.28 + Math.random() * 0.68), 'o2')
    }
    const seedOthers = compact ? 8 : 13
    for (let i = 0; i < seedOthers; i++) {
      spawnBubble(height * (0.15 + Math.random() * 0.85), 'round')
    }
    const seedMicro = compact ? 18 : 38
    for (let i = 0; i < seedMicro; i++) {
      spawnMicroBubble(undefined, height * (0.08 + Math.random() * 0.92), false)
    }

    let rafId = 0
    let frame = 0

    const tick = () => {
      frame += 1
      ctx.clearRect(0, 0, width, height)

      if (frame % spawnInterval === 0 && bubbles.length < maxBubbles) {
        spawnBubble()
      }
      if (frame % microSpawnInterval === 0 && microBubbles.length < maxMicro) {
        spawnMicroBubble()
      }

      // Subtle bottom oxygen source glow
      const glowHeight = compact ? 24 : 44
      const bottomGlow = ctx.createLinearGradient(0, height - glowHeight, 0, height)
      bottomGlow.addColorStop(0, 'rgba(56, 189, 248, 0)')
      bottomGlow.addColorStop(1, `rgba(56, 189, 248, ${compact ? 0.1 : 0.16})`)
      ctx.fillStyle = bottomGlow
      ctx.fillRect(0, height - glowHeight, width, glowHeight)

      // Update & draw ambient and trailing small micro-bubbles
      for (let i = microBubbles.length - 1; i >= 0; i--) {
        const m = microBubbles[i]
        m.y -= m.vy
        m.phase += m.swayFreq
        m.x = m.baseX + Math.sin(m.phase) * m.swayAmp

        let lifeFade = 1
        if (m.life !== undefined && m.maxLife !== undefined) {
          m.life += 1
          if (m.life >= m.maxLife) {
            microBubbles.splice(i, 1)
            continue
          }
          lifeFade = Math.max(0, 1 - m.life / m.maxLife)
        }

        if (m.y <= m.r + 1) {
          if (m.r >= 1.8 && Math.random() < 0.4) {
            rings.push({
              x: m.x,
              y: 2,
              r: m.r * 0.5,
              maxR: m.r * 2.4 + 2.5,
              life: 0,
              maxLife: 20,
            })
          }
          microBubbles.splice(i, 1)
          continue
        }

        const spawnFade = Math.min(1, Math.max(0.12, (height - m.y + 8) / (compact ? 14 : 22)))
        const stretch = 0.88 + Math.sin(m.phase * 1.6) * 0.1
        drawGlossyMicro(m.x, m.y, m.r, m.alpha * spawnFade * lifeFade, stretch)
      }

      // Update & draw photorealistic liquid-glass O2, round & wobbly bubbles
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i]
        b.y -= b.vy
        b.phase += b.swayFreq
        b.wobblePhase += b.wobbleFreq
        b.x = b.baseX + Math.sin(b.phase) * b.swayAmp

        // Spawn realistic tiny micro-bubbles trailing under rising O2 / larger bubbles
        if (b.kind === 'o2' || b.size > (compact ? 13 : 21)) {
          b.trailCooldown -= 1
          if (b.trailCooldown <= 0 && b.y < height - 6 && b.y > b.size * 0.6) {
            const spreadX = (Math.random() - 0.5) * b.size * 0.65
            spawnMicroBubble(b.x + spreadX, b.y + b.size * 0.36, true)
            b.trailCooldown = b.kind === 'o2' ? (compact ? 24 : 15) : 30 + Math.floor(Math.random() * 20)
          }
        }

        const halfSize = b.size * 0.5
        if (b.y <= halfSize * 0.55 + 1.5) {
          triggerBurst(b.x, halfSize * 0.72, b.kind === 'o2')
          bubbles.splice(i, 1)
          continue
        }

        const spawnFade = Math.min(1, Math.max(0.12, (height - b.y + 12) / (compact ? 20 : 34)))
        const topFade = Math.min(1, Math.max(0.35, b.y / (halfSize * 0.95)))
        const alpha = b.alpha * spawnFade * topFade

        const wobbleScaleX = 1 + Math.sin(b.wobblePhase) * 0.032
        const wobbleScaleY = 1 - Math.sin(b.wobblePhase) * 0.028
        const rot = b.rotation + Math.sin(b.phase * 0.9) * b.rotAmp

        const sprite = sprites[b.kind]
        if (sprite && sprite.complete && sprite.naturalWidth > 0) {
          ctx.save()
          ctx.translate(b.x, b.y)
          ctx.rotate(rot)
          ctx.scale(wobbleScaleX, wobbleScaleY)
          ctx.globalAlpha = alpha
          ctx.drawImage(sprite, -halfSize, -halfSize, b.size, b.size)
          ctx.restore()
        } else {
          drawGlossyMicro(b.x, b.y, halfSize * 0.65, alpha)
        }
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
        const ry = rx * 0.34
        const alpha = (1 - t) * 0.9

        const flash = ctx.createRadialGradient(ring.x, 1, 0, ring.x, 1, rx * 1.15)
        flash.addColorStop(0, `rgba(224, 242, 254, ${alpha * 0.6})`)
        flash.addColorStop(1, 'rgba(56, 189, 248, 0)')
        ctx.fillStyle = flash
        ctx.fillRect(ring.x - rx * 1.25, 0, rx * 2.5, rx * 0.95)

        ctx.beginPath()
        ctx.ellipse(ring.x, 3, rx, ry, 0, 0, Math.PI * 2)
        ctx.lineWidth = (compact ? 1.15 : 1.45) * (1 - t * 0.5)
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
        drawGlossyMicro(d.x, d.y, d.r * (1 - t * 0.4), alpha * 0.95)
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
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}

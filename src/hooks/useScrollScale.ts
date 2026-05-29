import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── useScrollScale: scale + parallax suave en scroll ────────────────────────

type ScrollScaleOpts = {
  from?: number
  to?: number
  blur?: number
  opacity?: number
  yPx?: number
  start?: string
  end?: string
  scrub?: boolean | number
}

export function useScrollScale<T extends HTMLElement = HTMLElement>(opts: ScrollScaleOpts = {}) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const {
      from = 0.9,
      to = 1,
      blur = 0,
      opacity = 1,
      yPx = 24,
      start = 'top 88%',
      end = 'top 35%',
      scrub = 0.8,
    } = opts

    gsap.set(el, {
      scale: from,
      opacity: opacity === 1 ? 0.7 : opacity,
      y: yPx,
      filter: blur ? `blur(${blur}px)` : 'none',
      transformOrigin: '50% 50%',
      willChange: 'transform, opacity, filter',
    })

    const ctx = gsap.context(() => {
      gsap.to(el, {
        scale: to,
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub,
          invalidateOnRefresh: true,
        },
      })
    }, el)

    return () => { ctx.revert() }
  }, [opts.from, opts.to, opts.blur, opts.opacity, opts.yPx, opts.start, opts.end, opts.scrub])

  return ref
}

// ─── useScrollFadeUp: reveal estilo AOS (fade-up uniforme) ───────────────────

type FadeUpOpts = {
  yPx?: number
  duration?: number
  delay?: number
  start?: string
  once?: boolean
}

export function useScrollFadeUp<T extends HTMLElement = HTMLElement>(opts: FadeUpOpts = {}) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const {
      yPx = 32,
      duration = 0.9,
      delay = 0,
      start = 'top 85%',
      once = true,
    } = opts

    gsap.set(el, { opacity: 0, y: yPx, willChange: 'transform, opacity' })

    const ctx = gsap.context(() => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        },
      })
    }, el)

    return () => { ctx.revert() }
  }, [opts.yPx, opts.duration, opts.delay, opts.start, opts.once])

  return ref
}

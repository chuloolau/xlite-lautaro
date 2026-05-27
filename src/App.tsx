import { useEffect, useRef, useState } from 'react'

// ─── CountUp: anima un número de 0 al target cuando entra en viewport ─────────

function CountUp({ to, decimals = 1, duration = 1800, prefix = '', suffix = '' }: {
  to: number
  decimals?: number
  duration?: number
  prefix?: string
  suffix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !started) { setStarted(true); io.disconnect() } },
      { threshold: 0.35 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(to * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
      else setVal(to)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [started, to, duration])

  return (
    <span ref={ref} className="tabular-figures">
      {prefix}{val.toFixed(decimals)}{suffix}
    </span>
  )
}

// ─── SplitText: divide el texto en palabras con stagger animation ───────────

function SplitText({ children, className = '', delay = 0, stagger = 60 }: {
  children: string
  className?: string
  delay?: number
  stagger?: number
}) {
  const words = children.split(' ')
  return (
    <span className={`word-rise ${className}`}>
      {words.map((w, i) => (
        <span
          key={i}
          style={{ animationDelay: `${delay + i * stagger}ms` }}
        >
          {w}{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

// ─── Reveal on scroll ────────────────────────────────────────────────────────

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const { ref, inView } = useInView(0.15)
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(24px)',
        transition: `opacity 900ms ${delay}ms cubic-bezier(.22,1,.36,1), transform 900ms ${delay}ms cubic-bezier(.22,1,.36,1)`,
      }}
    >
      {children}
    </div>
  )
}

// ─── Tesla-style pill buttons ────────────────────────────────────────────────

function PillButton({
  href,
  variant = 'primary',
  children,
  target,
}: {
  href: string
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
  target?: string
}) {
  const isPrimary = variant === 'primary'
  return (
    <a
      href={href}
      target={target}
      rel={target ? 'noopener noreferrer' : undefined}
      className="cta-magnetic font-mono px-12 py-3 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase no-underline text-center min-w-[244px] block"
      style={{
        background: isPrimary ? '#0b1a2c' : 'rgba(11,26,44,0.04)',
        color: isPrimary ? '#fafaf7' : '#0b1a2c',
        border: isPrimary ? '1px solid #0b1a2c' : '1px solid rgba(11,26,44,0.14)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {children}
    </a>
  )
}

// ─── Tesla Panel — full viewport with background visual + overlay text + CTAs

function TeslaPanel({
  id,
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  children,
  textColor = '#fff',
  background,
}: {
  id?: string
  eyebrow?: string
  title: React.ReactNode
  subtitle?: React.ReactNode
  primaryCta?: { label: string; href: string; target?: string }
  secondaryCta?: { label: string; href: string; target?: string }
  children?: React.ReactNode
  textColor?: '#fff' | '#171a20'
  background?: string
}) {
  return (
    <section
      id={id}
      className="relative h-screen min-h-[640px] w-full overflow-hidden flex flex-col items-center"
      style={{ background }}
    >
      <Reveal className="relative z-10 text-center pt-24 md:pt-28 px-6">
        {eyebrow && (
          <p
            className="font-mono uppercase mb-4 text-[10px] md:text-[11px]"
            style={{ color: textColor === '#fff' ? 'rgba(255,255,255,0.5)' : 'rgba(11,26,44,0.5)', letterSpacing: '0.3em' }}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className="font-display leading-[0.95]"
          style={{
            color: textColor === '#fff' ? '#ffffff' : '#0b1a2c',
            fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
            fontWeight: 500,
            letterSpacing: '-0.045em',
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className="mt-4 text-sm md:text-base font-light max-w-xl mx-auto"
            style={{ color: textColor === '#fff' ? 'rgba(255,255,255,0.65)' : 'rgba(11,26,44,0.55)' }}
          >
            {subtitle}
          </p>
        )}
      </Reveal>

      {/* Visual — flex-grow al centro */}
      <div className="relative z-10 flex-1 flex items-center justify-center w-full px-6 py-6 min-h-0">
        {children}
      </div>

      {(primaryCta || secondaryCta) && (
        <Reveal delay={250} className="relative z-10 pb-10 md:pb-14 px-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            {primaryCta && (
              <PillButton href={primaryCta.href} target={primaryCta.target} variant="primary">
                {primaryCta.label}
              </PillButton>
            )}
            {secondaryCta && (
              <PillButton href={secondaryCta.href} target={secondaryCta.target} variant="secondary">
                {secondaryCta.label}
              </PillButton>
            )}
          </div>
        </Reveal>
      )}
    </section>
  )
}

// ─── Navbar (Tesla-style: minimal) ───────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Producto', href: '#inicio' },
    { label: 'Especificaciones', href: '#especificaciones' },
    { label: 'Aplicaciones', href: '#aplicaciones' },
  ]

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
      }}
    >
      <div className="max-w-[1900px] mx-auto px-6 md:px-10 h-20 md:h-24 flex items-center justify-between">
        <a href="#inicio" className="flex items-center no-underline">
          <img
            src="/logo-xlyte.png"
            alt="XLYTE Battery"
            className="h-14 md:h-16 w-auto object-contain"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[13px] font-semibold px-4 py-1.5 rounded-md no-underline transition-colors duration-200"
              style={{ color: '#171a20' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.05)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <a
            href="#contacto"
            className="text-[13px] font-semibold px-4 py-1.5 rounded-md no-underline transition-colors duration-200"
            style={{ color: '#171a20' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.05)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
          >
            Contacto
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-[13px] font-semibold px-3 py-1.5 rounded-md"
          style={{ color: '#171a20', background: 'transparent', border: 'none', cursor: 'pointer' }}
        >
          Menú
        </button>
      </div>

      {open && (
        <div
          className="lg:hidden"
          style={{
            background: 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0,0,0,0.06)',
          }}
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {[...links, { label: 'Contacto', href: '#contacto' }].map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold py-3 px-3 rounded-md no-underline transition-colors duration-200"
                style={{ color: '#171a20' }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

// ─── Hero (Tesla-style: huge title, video centered, pill CTAs) ───────────────

function Hero() {
  const [loaded, setLoaded] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => { requestAnimationFrame(() => setTimeout(() => setLoaded(true), 80)) }, [])

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative h-screen min-h-[640px] w-full overflow-hidden flex flex-col items-center justify-center"
      style={{ background: '#ffffff' }}
    >
      {/* Imagen key-visual contenida (XLYTE BATTERY · LINK + paisaje + batería) */}
      <img
        ref={imageRef}
        src="/hero-keyvisual.jpg"
        alt="XLYTE Battery — Batería de Litio LINK"
        className="relative z-0 object-contain will-change-transform"
        style={{
          maxHeight: 'min(78vh, 760px)',
          maxWidth: 'min(88vw, 700px)',
          marginTop: '3vh',
          transition: 'opacity 200ms linear, transform 200ms linear',
          opacity: loaded ? 1 : 0,
        }}
      />

      {/* Pills — abajo, dentro del Hero */}
      <div
        className="relative z-10 w-full flex justify-center px-6 pt-6 pb-10 md:pb-14"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'none' : 'translateY(10px)',
          transition: 'opacity 900ms 550ms cubic-bezier(.22,1,.36,1), transform 900ms 550ms cubic-bezier(.22,1,.36,1)',
        }}
      >
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <PillButton href="#contacto" variant="primary">Consultar Precio</PillButton>
          <PillButton href="#especificaciones" variant="secondary">Conocer Más</PillButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
        style={{ opacity: loaded ? 0.45 : 0, transition: 'opacity 1s 1200ms' }}
      >
        <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="#0065B1" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}

// ─── "Por qué elegir XLYTE" — banda con 5 iconos ────────────────────────────

function PorQueElegir() {
  const items = [
    {
      title: '6 años',
      subtitle: 'de garantía',
      bold: 'top' as const,
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9 md:w-10 md:h-10">
          <circle cx="32" cy="26" r="13" />
          <path d="M22 36 L18 56 L32 49 L46 56 L42 36" />
          <path d="M27 26 L31 30 L38 22" />
        </svg>
      ),
    },
    {
      title: 'Libre',
      subtitle: 'mantenimiento',
      bold: 'top' as const,
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9 md:w-10 md:h-10">
          {/* Llave inglesa */}
          <path d="M44 12 a8 8 0 0 0 -10 10 L18 38 a4 4 0 0 0 0 6 l2 2 a4 4 0 0 0 6 0 L42 30 a8 8 0 0 0 10 -10 l-6 6 -4 -4 z" />
          {/* Destornillador */}
          <line x1="38" y1="38" x2="50" y2="50" />
          <path d="M48 48 l6 -6 l4 4 l-6 6 z" />
        </svg>
      ),
    },
    {
      title: 'Carga',
      subtitle: 'rápida',
      bold: 'bottom' as const,
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9 md:w-10 md:h-10">
          {/* Círculo punteado */}
          <path d="M52 32 a20 20 0 1 1 -8 -16" strokeDasharray="3 3" />
          <path d="M44 10 L44 18 L52 18" />
          {/* Rayo */}
          <path d="M34 20 L24 34 L32 34 L28 46 L40 30 L32 30 z" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      title: 'Menor',
      subtitle: 'peso',
      bold: 'top' as const,
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9 md:w-10 md:h-10">
          {/* Pesa */}
          <path d="M26 16 a6 4 0 0 1 12 0" />
          <path d="M22 22 C 22 22, 14 30, 14 42 a14 14 0 0 0 36 0 c 0 -12 -8 -20 -8 -20 z" />
          {/* Flecha hacia abajo */}
          <line x1="32" y1="32" x2="32" y2="46" />
          <path d="M27 41 L32 46 L37 41" />
        </svg>
      ),
    },
    {
      title: 'Vida útil',
      subtitle: '15 años',
      bold: 'bottom' as const,
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9 md:w-10 md:h-10">
          {/* Escudo */}
          <path d="M32 8 L52 16 V32 c0 12 -8 20 -20 24 c -12 -4 -20 -12 -20 -24 V16 z" />
          {/* Reloj con flecha */}
          <circle cx="32" cy="30" r="7" />
          <path d="M32 26 L32 30 L35 32" />
        </svg>
      ),
    },
  ]

  return (
    <section
      id="por-que-elegir"
      className="relative w-full overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f7f9fc 0%, #ffffff 100%)' }}
    >
      {/* Líneas diagonales sutiles de fondo */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1000 300"
      >
        <path d="M -100 0 L 400 300 L 600 300 L 100 0 z" fill="rgba(30,109,184,0.025)" />
        <path d="M 700 0 L 1100 300 L 1300 300 L 900 0 z" fill="rgba(30,109,184,0.04)" />
      </svg>

      <div className="relative z-10 max-w-[1500px] mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14 items-center">
          {/* Título */}
          <Reveal>
            <p className="font-mono uppercase text-center lg:text-left mb-2 text-[10px]" style={{ color: 'rgba(11,26,44,0.4)', letterSpacing: '0.3em' }}>
              Beneficios
            </p>
            <h2
              className="font-display text-center lg:text-left"
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)',
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: '-0.035em',
                color: '#0b1a2c',
                  }}
            >
              Por qué elegir{' '}
              <em className="not-italic font-semibold" style={{ color: '#0065B1' }}>X LYTE</em>.
            </h2>
          </Reveal>

          {/* Iconos */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-y-8 gap-x-4">
            {items.map((it, i) => (
              <Reveal key={it.title + it.subtitle} delay={i * 80} className="flex flex-col items-center text-center">
                <div
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-white mb-4"
                  style={{ background: '#0065B1' }}
                >
                  {it.icon}
                </div>
                <div className="text-sm leading-tight" style={{ color: 'rgba(23,26,32,0.85)' }}>
                  {it.bold === 'top' ? (
                    <>
                      <div className="font-bold">{it.title}</div>
                      <div className="font-light" style={{ color: 'rgba(23,26,32,0.7)' }}>{it.subtitle}</div>
                    </>
                  ) : (
                    <>
                      <div className="font-light" style={{ color: 'rgba(23,26,32,0.7)' }}>{it.title}</div>
                      <div className="font-bold">{it.subtitle}</div>
                    </>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Impacto Panel (stats + curva exponencial estilo Tesla) ─────────────────

function ImpactoPanel() {
  const stats = [
    { num: 6.7, decimals: 1, unit: 'GW', label: 'De potencia\nde la batería' },
    { num: 17.3, decimals: 1, unit: 'TWh', label: 'Energía\nsuministrada' },
    { num: 142.9, decimals: 1, unit: 'millones', label: 'horas de\nprotección' },
  ]

  // Curva exponencial: y = c * t^3 (más impactante visualmente)
  // viewBox: 0..1000 horizontal, 0..400 vertical (invertido en SVG)
  const buildCurve = () => {
    const pts: [number, number][] = []
    const n = 60
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const x = t * 1000
      // y crece exponencialmente, normalizado entre 380 (abajo) y 20 (arriba)
      const yNorm = Math.pow(t, 3.2)
      const y = 380 - yNorm * 360
      pts.push([x, y])
    }
    return pts
  }
  const points = buildCurve()
  const linePath = points
    .map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`))
    .join(' ')
  // Área (cierre hasta el eje inferior)
  const areaPath = `${linePath} L 1000 400 L 0 400 Z`

  return (
    <section
      id="impacto"
      className="relative h-screen min-h-[640px] w-full overflow-hidden flex flex-col items-center"
      style={{ background: '#ffffff' }}
    >
      {/* Stats arriba */}
      <Reveal className="relative z-10 w-full pt-28 md:pt-32 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-0">
          {stats.map((s, i) => (
            <div
              key={i}
              className="text-center px-4 md:px-6 py-2"
              style={{
                borderRight: i < stats.length - 1 ? '1px solid rgba(11,26,44,0.12)' : 'none',
              }}
            >
              <div
                className="font-display flex items-baseline justify-center gap-2"
                style={{
                  fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
                  lineHeight: 0.9,
                  fontWeight: 600,
                  letterSpacing: '-0.045em',
                  color: '#0b1a2c',
                      }}
              >
                <CountUp to={s.num} decimals={s.decimals} duration={2000} />
                <span
                  className="font-mono uppercase"
                  style={{
                    fontSize: 'clamp(0.7rem, 0.9vw, 0.95rem)',
                    color: 'rgba(11,26,44,0.55)',
                    letterSpacing: '0.12em',
                  }}
                >
                  {s.unit}
                </span>
              </div>
              <div
                className="mt-4 font-mono uppercase leading-snug whitespace-pre-line"
                style={{
                  color: 'rgba(11,26,44,0.5)',
                  fontSize: 'clamp(0.65rem, 0.75vw, 0.78rem)',
                  letterSpacing: '0.15em',
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Curva */}
      <div className="relative z-10 flex-1 w-full flex items-center justify-center px-6 md:px-10 pb-8 min-h-0">
        <Reveal delay={250} className="w-full max-w-5xl">
          <svg
            viewBox="0 0 1080 460"
            className="w-full h-auto"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="impactoArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0065B1" stopOpacity="0.55" />
                <stop offset="60%" stopColor="#0065B1" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0065B1" stopOpacity="0" />
              </linearGradient>
              <filter id="impactoGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Plot area: x [40, 1000], y [20, 400] */}
            <g transform="translate(40, 20)">
              {/* Eje Y vertical sutil en x=0 */}
              <line x1="0" y1="0" x2="0" y2="380" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
              {/* Ticks debajo en el eje x */}
              {Array.from({ length: 21 }).map((_, i) => (
                <line
                  key={i}
                  x1={(i * 1000) / 20}
                  y1="380"
                  x2={(i * 1000) / 20}
                  y2="385"
                  stroke="rgba(0,0,0,0.18)"
                  strokeWidth="1"
                />
              ))}
              {/* Área bajo la curva */}
              <path d={areaPath} fill="url(#impactoArea)" />
              {/* Curva */}
              <path
                d={linePath}
                fill="none"
                stroke="#0065B1"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#impactoGlow)"
              />
              {/* Punto de origen */}
              <circle cx="0" cy="380" r="4.5" fill="#171a20" />
            </g>

            {/* Labels eje Y (derecha) */}
            <text x="1060" y="40" textAnchor="end" fill="rgba(23,26,32,0.85)" fontSize="14" fontWeight="300">1M</text>
            <text x="1060" y="220" textAnchor="end" fill="rgba(23,26,32,0.7)" fontSize="13" fontWeight="300">500K</text>
            <text x="1060" y="400" textAnchor="end" fill="rgba(23,26,32,0.7)" fontSize="13" fontWeight="300">0</text>

            {/* Labels eje X */}
            <text x="40" y="450" textAnchor="middle" fill="rgba(23,26,32,0.75)" fontSize="13" fontWeight="300">2015</text>
            <text x="520" y="430" textAnchor="middle" fill="rgba(23,26,32,0.6)" fontSize="13" fontWeight="300">2020</text>
            <text x="1000" y="450" textAnchor="middle" fill="rgba(23,26,32,0.85)" fontSize="13" fontWeight="300">2025</text>
          </svg>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Performance Panel ───────────────────────────────────────────────────────

function PerformancePanel() {
  return (
    <TeslaPanel
      id="performance"
      eyebrow="Performance Técnico"
      title={<>Curvas Reales.</>}
      subtitle="LiFePO₄ con voltaje estable durante todo el ciclo y hasta 10.000 ciclos de vida útil."
      primaryCta={{ label: 'Ver Especificaciones', href: '#especificaciones' }}
      secondaryCta={{ label: 'Consultar', href: '#contacto' }}
      textColor="#171a20"
      background="linear-gradient(180deg, #f7f7f7 0%, #ffffff 100%)"
    >
      <img
        src="/graficos-12v.jpg"
        alt="Curvas técnicas batería 12V XLYTE"
        className="object-contain max-h-full rounded-2xl"
        style={{ maxWidth: 'min(900px, 95vw)', boxShadow: '0 30px 80px -30px rgba(0,0,0,0.18)' }}
      />
    </TeslaPanel>
  )
}

// ─── Plug & Play Panel ───────────────────────────────────────────────────────

function PlugPlayPanel() {
  return (
    <TeslaPanel
      id="plug-play"
      eyebrow="Inteligencia y Conectividad"
      title={<>Plug &amp; Play.</>}
      subtitle="Instalación inmediata. Compatibilidad universal con los principales inversores del mercado y BMS inteligente integrado."
      primaryCta={{ label: 'Consultar', href: '#contacto' }}
      secondaryCta={{ label: 'Aplicaciones', href: '#aplicaciones' }}
      textColor="#fff"
      background="linear-gradient(180deg, #050505 0%, #0a0a0a 100%)"
    >
      <div className="grid grid-cols-2 gap-3 md:gap-5 max-w-2xl w-full">
        {[
          { icon: '⚡', title: 'Plug & Play', desc: 'Instalación sin complicaciones' },
          { icon: '🔗', title: 'Compatibilidad', desc: 'Inversores universales' },
          { icon: '📡', title: 'Monitoreo', desc: 'Control en tiempo real' },
          { icon: '🔋', title: 'BMS Inteligente', desc: 'Gestión activa de celdas' },
        ].map((c) => (
          <div
            key={c.title}
            className="p-6 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="text-3xl mb-3">{c.icon}</div>
            <div className="text-sm font-semibold text-white mb-1">{c.title}</div>
            <div className="text-xs text-white/50">{c.desc}</div>
          </div>
        ))}
      </div>
    </TeslaPanel>
  )
}

// ─── Modular Panel (Maestro-Esclavo) ─────────────────────────────────────────

function ModularPanel() {
  return (
    <TeslaPanel
      id="modular"
      eyebrow="Sistema Escalable"
      title={<>Maestro &amp; Esclavo.</>}
      subtitle="Comenzá con una unidad y expandí en paralelo. El sistema LINK crece con tus necesidades sin reemplazar la instalación."
      primaryCta={{ label: 'Consultar', href: '#contacto' }}
      secondaryCta={{ label: 'Especificaciones', href: '#especificaciones' }}
      textColor="#171a20"
      background="linear-gradient(180deg, #ffffff 0%, #f5f5f7 100%)"
    >
      <div
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden"
        style={{
          boxShadow: '0 40px 80px -25px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.05)',
        }}
      >
        <video
          src="/modular-carro.mp4"
          poster="/modular-carro-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-auto block"
        />
      </div>
    </TeslaPanel>
  )
}

// ─── Applications Panel ──────────────────────────────────────────────────────

function ApplicationsPanel() {
  type App = {
    title: string
    desc: string
    img?: string
    gradient: string
    icon: React.ReactNode
  }
  const apps: App[] = [
    {
      title: 'Solar Off-Grid',
      desc: 'Casas rurales, refugios y zonas sin acceso a la red eléctrica.',
      img: '/app-off-grid.jpg',
      gradient: 'linear-gradient(135deg, #fbbf24 0%, #ea580c 50%, #7c2d12 100%)',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="22" r="6" />
          <path d="M32 8 V12 M32 32 V36 M18 22 H22 M42 22 H46 M22 12 L24 14 M40 32 L42 34 M22 32 L24 30 M40 12 L42 10" />
          <path d="M10 50 L54 50 L48 42 L16 42 z" />
        </svg>
      ),
    },
    {
      title: 'Solar On-Grid',
      desc: 'Autoconsumo con respaldo. Aprovechá el sol y bajá la factura.',
      gradient: 'linear-gradient(135deg, #0065B1 0%, #0369a1 50%, #082f49 100%)',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 12 H50 V36 H14 z M14 12 L18 6 L46 6 L50 12 M22 20 H42 M22 26 H42 M22 32 H38" />
          <path d="M28 36 V44 M36 36 V44 M20 50 H44" />
        </svg>
      ),
    },
    {
      title: 'Sistema de Riego',
      desc: 'Bombeo agrícola autónomo. Agua donde no llega la red.',
      img: '/app-riego.jpg',
      gradient: 'linear-gradient(135deg, #65a30d 0%, #166534 50%, #052e16 100%)',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 50 H50 M18 50 V32 H46 V50 M30 32 V20 a4 4 0 0 1 8 0 V32" />
          <path d="M22 14 Q24 18 22 22 M28 10 Q30 14 28 18 M34 14 Q36 18 34 22" />
        </svg>
      ),
    },
    {
      title: 'Backup de Energía',
      desc: 'Respaldo automático ante cortes. Continuidad sin interrupciones.',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #991b1b 50%, #450a0a 100%)',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 6 L14 28 H28 L24 50 L46 26 H32 z" />
        </svg>
      ),
    },
    {
      title: 'Náutica · RV · Golf',
      desc: 'Embarcaciones, motorhomes y carros de golf. Energía portátil de alta densidad.',
      img: '/app-movilidad.jpg',
      gradient: 'linear-gradient(135deg, #0891b2 0%, #155e75 50%, #083344 100%)',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 40 L54 40 L48 50 H16 z" />
          <path d="M32 14 V40 M22 28 L32 14 L42 28" />
          <path d="M6 50 Q14 56 22 50 Q30 56 38 50 Q46 56 54 50" />
        </svg>
      ),
    },
    {
      title: 'Industria / Telecom',
      desc: 'Torres remotas, fábricas y minería. Energía industrial 24/7.',
      img: '/app-industria.jpg',
      gradient: 'linear-gradient(135deg, #64748b 0%, #334155 50%, #0f172a 100%)',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 50 H50 M18 50 V20 L26 14 V50 M30 50 V14 H42 V50 M46 50 V26 L50 22 V50" />
          <path d="M22 24 H22.5 M22 30 H22.5 M22 36 H22.5 M34 22 H38 M34 28 H38 M34 34 H38 M34 40 H38" />
        </svg>
      ),
    },
  ]

  return (
    <section
      id="aplicaciones"
      className="relative w-full overflow-hidden"
      style={{ background: '#ffffff' }}
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <Reveal className="mb-12 md:mb-16 text-center">
          <p className="text-[11px] md:text-xs font-semibold tracking-[0.3em] uppercase mb-4" style={{ color: 'rgba(23,26,32,0.5)' }}>
            Versatilidad de Uso
          </p>
          <h2
            className="font-display leading-[0.95]"
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
              fontWeight: 500,
              letterSpacing: '-0.045em',
              color: '#0b1a2c',
              }}
          >
            Donde la <em className="not-italic font-semibold" style={{ color: '#0065B1' }}>necesitás</em>.
          </h2>
          <p className="mt-4 text-sm md:text-base font-light max-w-xl mx-auto" style={{ color: 'rgba(23,26,32,0.6)' }}>
            Un solo producto, todas las aplicaciones. La batería LINK se adapta a cada entorno.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {apps.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <a
                href="#contacto"
                className="group relative block aspect-[4/5] rounded-2xl overflow-hidden no-underline"
                style={{ background: a.gradient }}
              >
                {/* Si hay imagen real, va acá */}
                {a.img && (
                  <img
                    src={a.img}
                    alt={a.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                {/* Icono grande de fondo */}
                <div
                  className="absolute top-6 right-6 w-16 h-16 md:w-20 md:h-20 pointer-events-none transition-opacity duration-500 group-hover:opacity-100"
                  style={{ color: 'rgba(255,255,255,0.4)', opacity: 0.65 }}
                >
                  {a.icon}
                </div>

                {/* Overlay gradient bottom para legibilidad */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0) 100%)' }}
                />

                {/* Texto */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                  <h3
                    className="font-bold text-white mb-2 leading-tight"
                    style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', letterSpacing: '-0.01em' }}
                  >
                    {a.title}
                  </h3>
                  <p className="text-sm font-light leading-snug" style={{ color: 'rgba(255,255,255,0.85)' }}>
                    {a.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-white opacity-80 group-hover:opacity-100 transition-opacity">
                    Consultar
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Specs (Tesla Powerwall layout: imagen + grupos) ─────────────────────────

function Specs() {
  const groups = [
    {
      title: 'Capacidad de energía',
      items: [
        'Tecnología LiFePO₄',
        '12.8 V nominal',
        'Hasta 10.000 ciclos de vida',
        '100% de profundidad de descarga utilizable',
      ],
    },
    {
      title: 'Instalación',
      items: [
        'Plug & Play',
        'Compatibilidad universal con inversores',
        'Sistema Maestro-Esclavo escalable',
        'Interior o exterior protegido',
        'Conexión a sistemas solares estándar',
      ],
    },
    {
      title: 'Potencia',
      items: [
        'Carga rápida bajo 1C',
        'Descarga estable durante todo el ciclo',
        'BMS inteligente integrado',
        'Voltaje de salida estable hasta el final',
      ],
    },
    {
      title: 'Certificaciones',
      items: [
        'BMS con protección contra sobrecarga, descarga y cortocircuito',
        'Cumple con estándares de seguridad internacionales',
        'Calidad industrial argentina',
      ],
    },
    {
      title: 'Tamaño y peso',
      items: [
        'Alto × Ancho × Profundidad',
        'Formato compacto modular',
        'Diseño liviano vs plomo-ácido',
      ],
    },
    {
      title: 'Garantía',
      items: [
        '6 años',
        '15 años de vida útil estimada',
        '0 mantenimiento',
      ],
    },
  ]

  return (
    <section
      id="especificaciones"
      className="relative w-full overflow-hidden"
      style={{ background: '#ffffff' }}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
          {/* Imagen del producto (izquierda) */}
          <Reveal>
            <div className="relative flex items-center justify-center">
              <img
                src="/producto-detalle.jpg"
                alt="Batería de Litio XLYTE LINK"
                className="w-auto h-auto object-contain"
                style={{
                  maxHeight: 'min(75vh, 720px)',
                  maxWidth: '100%',
                }}
              />
            </div>
          </Reveal>

          {/* Panel de especificaciones (derecha) */}
          <Reveal delay={150}>
            <div className="lg:pl-4">
              <p className="font-mono uppercase mb-3 text-[10px] md:text-[11px]" style={{ color: 'rgba(11,26,44,0.5)', letterSpacing: '0.25em' }}>
                Ficha técnica
              </p>
              <h2
                className="font-display leading-[1] mb-12 md:mb-16"
                style={{
                  fontSize: 'clamp(2.5rem, 4.5vw, 4.5rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.045em',
                  color: '#0b1a2c',
                      }}
              >
                Especificaciones del{' '}
                <em className="not-italic font-semibold" style={{ color: '#0065B1' }}>LINK</em>.
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
                {groups.map((g) => (
                  <div key={g.title}>
                    <div className="w-10 h-px mb-5" style={{ background: 'rgba(23,26,32,0.55)' }} />
                    <h3 className="text-sm font-semibold mb-3" style={{ color: '#171a20' }}>
                      {g.title}
                    </h3>
                    <ul className="space-y-1.5">
                      {g.items.map((it) => (
                        <li
                          key={it}
                          className="text-[13px] leading-relaxed font-light"
                          style={{ color: 'rgba(23,26,32,0.7)' }}
                        >
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ─── Monitoreo App (estilo Tesla: features izq + phones der) ────────────────

function MonitoreoApp() {
  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="2" x2="12" y2="22" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      title: 'Personalizá tu configuración',
      desc: 'para optimizar el ahorro de energía y reducir costos.',
    },
    {
      icon: (
        <div className="font-bold text-2xl leading-none">24/7</div>
      ),
      title: 'Mantenete conectado',
      desc: 'con alertas instantáneas de estado de carga y eventos críticos.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="3" width="12" height="18" rx="2" />
          <line x1="10" y1="3" x2="14" y2="3" />
          <path d="M9 11 L11.5 13.5 L15 9" />
        </svg>
      ),
      title: 'Administrá tu energía',
      desc: 'desde cualquier lugar, en tiempo real.',
    },
  ]

  return (
    <section
      id="monitoreo"
      className="relative w-full overflow-hidden"
      style={{ background: '#ffffff' }}
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16 items-center">
          {/* Features (izquierda) */}
          <div className="flex flex-col gap-12 md:gap-16">
            {features.map((f, i) => (
              <Reveal key={i} delay={i * 100} className="max-w-sm">
                <div className="w-7 h-7 mb-5" style={{ color: '#171a20' }}>{f.icon}</div>
                <h3 className="text-sm font-bold mb-2 leading-snug" style={{ color: '#171a20' }}>
                  {f.title}
                </h3>
                <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(23,26,32,0.6)' }}>
                  {f.desc}
                </p>
              </Reveal>
            ))}
          </div>

          {/* iPhone mockup — screenshot real de la app XLYTE */}
          <Reveal delay={200}>
            <div className="relative w-full flex items-center justify-center py-6">
              <IphoneMockup />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ─── iPhone Mockup (con Dynamic Island, contenido = screenshot app) ──────────

function IphoneMockup() {
  return (
    <div
      className="relative"
      style={{
        width: 'min(320px, 88vw)',
        aspectRatio: '9 / 19.5',
        borderRadius: '52px',
        background: '#0a0a0a',
        padding: '12px',
        boxShadow:
          '0 50px 100px -20px rgba(0,0,0,0.35), 0 0 0 1.5px rgba(0,0,0,0.7), 0 0 0 2.5px rgba(255,255,255,0.04), 0 0 0 11px rgba(40,40,42,0.85)',
      }}
    >
      {/* Side buttons (volume / power) */}
      <div className="absolute left-[-13px] top-[105px] w-[3px] h-[28px] rounded-l-sm bg-[#2a2a2c]" />
      <div className="absolute left-[-13px] top-[150px] w-[3px] h-[48px] rounded-l-sm bg-[#2a2a2c]" />
      <div className="absolute left-[-13px] top-[210px] w-[3px] h-[48px] rounded-l-sm bg-[#2a2a2c]" />
      <div className="absolute right-[-13px] top-[140px] w-[3px] h-[68px] rounded-r-sm bg-[#2a2a2c]" />

      {/* Pantalla */}
      <div
        className="relative w-full h-full overflow-hidden"
        style={{
          borderRadius: '42px',
          background: '#000',
          backgroundImage: 'url(/monitoreo-app.png)',
          backgroundSize: '180% auto',
          backgroundPosition: '0% 0%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Dynamic Island */}
        <div
          className="absolute top-[10px] left-1/2 -translate-x-1/2 z-30 pointer-events-none"
          style={{
            width: '102px',
            height: '30px',
            background: '#000',
            borderRadius: '999px',
          }}
        />
      </div>
    </div>
  )
}

// ─── Contact ─────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <section
      id="contacto"
      className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden"
      style={{ background: '#ffffff' }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,101,177,0.10) 0%, rgba(0,101,177,0) 65%)' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 text-center">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase mb-3" style={{ color: 'rgba(23,26,32,0.55)' }}>
            Contacto
          </p>
          <h2
            className="font-display leading-[0.95] mb-4"
            style={{
              fontSize: 'clamp(2.75rem, 6vw, 6rem)',
              fontWeight: 500,
              letterSpacing: '-0.05em',
              color: '#0b1a2c',
              }}
          >
            Hacé tu proyecto <em className="not-italic font-semibold" style={{ color: '#0065B1' }}>realidad</em>.
          </h2>
          <p className="text-base md:text-lg font-light mb-12 max-w-md mx-auto" style={{ color: 'rgba(23,26,32,0.6)' }}>
            Asesoramiento técnico gratuito. Respondemos en menos de 24 horas.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="grid sm:grid-cols-3 gap-3 mb-12 max-w-2xl mx-auto">
            {[
              {
                label: 'Email',
                value: 'info@xlyte.ar',
                href: 'mailto:info@xlyte.ar',
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                ),
              },
              {
                label: 'WhatsApp',
                value: '+54 9 3571 317893',
                href: 'https://wa.me/5493571317893',
                icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                ),
              },
              {
                label: 'Ubicación',
                value: 'Almafuerte, Córdoba',
                href: 'https://maps.google.com/?q=Almafuerte+C%C3%B3rdoba',
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                ),
              },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-5 rounded-2xl no-underline transition-all duration-300"
                style={{ background: '#f5f5f7', border: '1px solid rgba(0,0,0,0.06)' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#eef2f5'; e.currentTarget.style.borderColor = 'rgba(0,101,177,0.3)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#f5f5f7'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)' }}
              >
                <div style={{ color: 'rgba(23,26,32,0.7)' }}>{c.icon}</div>
                <div className="text-[10px] uppercase tracking-[0.2em]" style={{ color: 'rgba(23,26,32,0.4)' }}>{c.label}</div>
                <div className="text-sm font-medium text-center" style={{ color: '#171a20' }}>{c.value}</div>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={350}>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <PillButton
              href="https://wa.me/5493571317893?text=Hola,%20quiero%20consultar%20sobre%20la%20Batería%20XLYTE%20LINK"
              target="_blank"
              variant="secondary"
            >
              WhatsApp
            </PillButton>
            <PillButton href="mailto:info@xlyte.ar" variant="primary">
              Enviar Email
            </PillButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{ background: '#ffffff', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <img
          src="/logo-xlyte.png"
          alt="XLYTE Battery"
          className="h-7 w-auto object-contain"
          style={{ opacity: 0.85 }}
        />
        <div className="flex flex-wrap justify-center gap-6 text-[11px] uppercase tracking-[0.15em]" style={{ color: 'rgba(23,26,32,0.5)' }}>
          <span>Producto Baratec</span>
          <span>Almafuerte · Córdoba</span>
          <a href="mailto:info@xlyte.ar" className="transition-colors no-underline" style={{ color: 'inherit' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#0065B1' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(23,26,32,0.5)' }}
          >
            info@xlyte.ar
          </a>
        </div>
        <p className="text-[10px] tracking-[0.15em] uppercase" style={{ color: 'rgba(23,26,32,0.4)' }}>© {new Date().getFullYear()} XLYTE</p>
      </div>
    </footer>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar />
      <Hero />
      <PorQueElegir />
      <Specs />
      <ImpactoPanel />
      <ModularPanel />
      <ApplicationsPanel />
      <MonitoreoApp />
      <Contact />
      <Footer />
    </>
  )
}

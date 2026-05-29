import { useEffect, useState } from 'react'
import { useScrollScale, useScrollFadeUp } from './hooks/useScrollScale'

// ─── Icon factory (reemplazo Material Symbols) ───────────────────────────────

const Icon = {
  ArrowRight: (cls = 'w-4 h-4') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  Play: (cls = 'w-6 h-6') => (
    <svg className={cls} fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  ),
  Bolt: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Shield: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Stack: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14-7H5m14 14H5" />
    </svg>
  ),
  Battery: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 10v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2zM23 12h-2M9 12h6" />
    </svg>
  ),
  Solar: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2M5.6 5.6l1.4 1.4M3 12h2m1.4 6.4l1.4-1.4M12 21v-2m6.4-1.6l-1.4-1.4M21 12h-2m-1.6-6.4l-1.4 1.4M12 16a4 4 0 100-8 4 4 0 000 8z" />
    </svg>
  ),
  Industry: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V10l-7 5V10l-7 5v6h14z" />
    </svg>
  ),
  Truck: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8h4l3 4v4a1 1 0 01-1 1h-1" />
    </svg>
  ),
  Backup: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  Smart: (cls = 'w-5 h-5') => (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
}

// ─── Navbar (fixed, blur, minimal) ───────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    fn()
    return () => window.removeEventListener('scroll', fn)
  }, [])
  const links = [
    { label: 'Producto', href: '#producto' },
    { label: 'Tecnología', href: '#tecnologia' },
    { label: 'Aplicaciones', href: '#aplicaciones' },
    { label: 'Monitoreo', href: '#monitoreo' },
    { label: 'Especificaciones', href: '#especificaciones' },
  ]
  // Light en Hero (top) → Dark al scrollear sobre secciones internas
  const bg = scrolled ? 'rgba(10,10,10,0.85)' : 'rgba(247,248,250,0.82)'
  const border = scrolled ? 'rgba(255,255,255,0.08)' : 'rgba(11,26,44,0.08)'
  const linkColor = scrolled ? 'rgba(255,255,255,0.65)' : 'rgba(11,26,44,0.65)'
  const linkHover = scrolled ? '#ffffff' : '#0a0a0a'
  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 border-b transition-all duration-300"
      style={{
        background: bg,
        backdropFilter: 'blur(14px) saturate(180%)',
        WebkitBackdropFilter: 'blur(14px) saturate(180%)',
        borderColor: border,
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 flex justify-between items-center h-[88px] md:h-[96px]">
        <div className="flex items-center gap-10">
          <a href="#" className="flex items-center no-underline">
            <img src="/logo-xlyte.png" alt="XLYTE Battery" className="h-14 md:h-16 w-auto object-contain" />
          </a>
          <div className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium tracking-tight transition-colors duration-200 no-underline"
                style={{ color: linkColor }}
                onMouseEnter={(e) => { e.currentTarget.style.color = linkHover }}
                onMouseLeave={(e) => { e.currentTarget.style.color = linkColor }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <a
          href="#contacto"
          className="px-4 py-2 rounded-full text-sm font-medium transition-all no-underline text-white"
          style={{ background: '#0065B1' }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9' }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
        >
          Consultar
        </a>
      </div>
    </nav>
  )
}

// ─── HeroProductImage (con scroll-scale GSAP) ────────────────────────────────

function HeroProductImage() {
  const ref = useScrollScale<HTMLDivElement>({
    from: 0.88,
    to: 1.04,
    yPx: 36,
    start: 'top 90%',
    end: 'top 25%',
    scrub: 0.8,
  })
  return (
    <div ref={ref} className="relative z-10 w-full max-w-[560px] px-4 md:px-0">
      <img
        src="/producto-frontal.jpg"
        alt="Batería de Litio XLYTE LINK"
        onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/producto-detalle.jpg' }}
        className="relative w-full h-auto object-contain rounded-2xl"
        style={{
          backgroundColor: '#ffffff',
          filter: 'drop-shadow(0 40px 60px rgba(0,101,177,0.40)) drop-shadow(0 20px 30px rgba(0,0,0,0.6))',
        }}
      />
    </div>
  )
}

// ─── ScrollScaleWrap (genérico — wrappea cualquier hijo con scroll-scale) ────

function ScrollScaleWrap({
  children,
  className = '',
  from = 0.92,
  to = 1.02,
  yPx = 24,
  start = 'top 85%',
  end = 'top 35%',
  scrub = 0.8 as boolean | number,
}: {
  children: React.ReactNode
  className?: string
  from?: number
  to?: number
  yPx?: number
  start?: string
  end?: string
  scrub?: boolean | number
}) {
  const ref = useScrollScale<HTMLDivElement>({ from, to, yPx, start, end, scrub })
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

// ─── Hero (asimétrico, 12-col, H1 grande + descripción a la derecha) ─────────

function Hero() {
  return (
    <section
      id="producto"
      className="relative w-full overflow-hidden"
      style={{ background: '#F7F8FA' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 mb-[100px] md:mb-[140px] pt-[120px] md:pt-[140px] pb-12 md:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-center">
        {/* Columna izquierda: título + descripción + CTAs */}
        <div className="lg:col-span-5 flex flex-col gap-6 md:gap-8">
          <h1
            className="font-black"
            style={{
              color: '#0a0a0a',
              fontSize: 'clamp(4rem, 10vw, 9rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.06em',
              fontWeight: 900,
              textShadow: '0 4px 20px rgba(0,101,177,0.15)',
            }}
          >
            LINK
          </h1>
          <p
            className="max-w-xl"
            style={{ color: 'rgba(11,26,44,0.65)', fontSize: '1.125rem', lineHeight: 1.6 }}
          >
            Baterías de litio LiFePO₄ con <strong style={{ color: '#0a0a0a' }}>10.000 ciclos</strong> de vida útil.
            Diseñadas y fabricadas en Argentina para almacenamiento solar, industrial y movilidad eléctrica.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <a
              href="#contacto"
              className="px-6 py-3 rounded-full text-sm font-medium text-white transition-all no-underline"
              style={{ background: '#0065B1' }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9' }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
            >
              Consultar Precio
            </a>
            <a
              href="#especificaciones"
              className="bg-transparent border px-6 py-3 rounded-full text-sm font-medium transition-all no-underline"
              style={{ borderColor: 'rgba(11,26,44,0.22)', color: '#0a0a0a' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(11,26,44,0.05)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
            >
              Hablar con un experto
            </a>
          </div>
          {/* Specs inline (mini tags) */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.15em]" style={{ color: 'rgba(11,26,44,0.55)' }}>51.2 V Nom</span>
            <span className="text-[11px] font-mono uppercase tracking-[0.15em]" style={{ color: 'rgba(11,26,44,0.55)' }}>100 Ah</span>
            <span className="text-[11px] font-mono uppercase tracking-[0.15em]" style={{ color: 'rgba(11,26,44,0.55)' }}>BMS Integrado</span>
            <span className="text-[11px] font-mono uppercase tracking-[0.15em]" style={{ color: 'rgba(11,26,44,0.55)' }}>Industria Argentina</span>
          </div>
        </div>

        {/* Columna derecha: composición Apolone — diagonal + stat huge + producto + pill */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[500px] lg:min-h-[580px]">

          {/* DIAGONAL STRIPE brand — capa de fondo (z-0) */}
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl"
            aria-hidden="true"
          >
            <div
              className="absolute"
              style={{
                top: '-40%',
                left: '-20%',
                width: '90%',
                height: '180%',
                background: 'linear-gradient(180deg, #0065B1 0%, #004e8c 100%)',
                transform: 'rotate(20deg)',
                borderRadius: '24px',
                boxShadow: '0 40px 80px -20px rgba(0,101,177,0.4)',
              }}
            />
            {/* Halo radial brand ambiente */}
            <div
              className="absolute -inset-10"
              style={{ background: 'radial-gradient(ellipse at 55% 55%, rgba(0,101,177,0.20) 0%, transparent 65%)', filter: 'blur(24px)' }}
            />
          </div>

          {/* STAT HUGE "LINK" — overlapping top-right (z-20) */}
          <div className="absolute top-2 right-2 md:top-4 md:right-6 z-20 pointer-events-none text-right">
            <div
              className="font-black tracking-tighter leading-none"
              style={{
                fontSize: 'clamp(4rem, 10vw, 9rem)',
                color: '#ffffff',
                letterSpacing: '-0.06em',
                textShadow: '0 6px 24px rgba(0,0,0,0.6), 0 2px 6px rgba(0,0,0,0.4)',
                fontFamily: 'Titillium Web, sans-serif',
                fontWeight: 900,
              }}
            >
              LINK
            </div>
            <div
              className="mt-1 md:mt-2 font-bold uppercase"
              style={{
                fontSize: 'clamp(0.7rem, 0.95vw, 1rem)',
                letterSpacing: '0.25em',
                color: 'rgba(255,255,255,0.85)',
                textShadow: '0 2px 8px rgba(0,0,0,0.5)',
              }}
            >
              Batería de Litio
            </div>
          </div>

          {/* IMAGEN PRODUCTO — centrada, encima de la diagonal (z-10) */}
          <HeroProductImage />

          {/* PILL FLOTANTE — bottom callout (z-30) */}
          <div
            className="absolute -bottom-4 md:-bottom-2 left-1/2 -translate-x-1/2 z-30"
            style={{
              filter: 'drop-shadow(0 12px 30px rgba(11,26,44,0.35))',
            }}
          >
            <div
              className="px-5 py-2.5 md:px-6 md:py-3 rounded-full flex items-center gap-2 whitespace-nowrap"
              style={{
                background: '#0a0a0a',
                color: '#ffffff',
              }}
            >
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em]">
                Tu batería dura
              </span>
              <span className="text-sm md:text-base font-black" style={{ color: '#0065B1' }}>
                10×
              </span>
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em]">
                más que las de plomo
              </span>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

// ─── Trust Strip + Logo Marquee (certificaciones) ────────────────────────────

function TrustMarquee() {
  const items = [
    { label: 'LiFePO₄', icon: Icon.Battery },
    { label: 'BMS Inteligente', icon: Icon.Smart },
    { label: 'CE Certified', icon: Icon.Shield },
    { label: 'IEC 62619', icon: Icon.Stack },
    { label: 'UN 38.3', icon: Icon.Bolt },
    { label: 'IP54', icon: Icon.Shield },
    { label: 'Plug & Play', icon: Icon.Stack },
    { label: 'Industria Argentina', icon: Icon.Industry },
  ]
  return (
    <>
      <section className="max-w-[1280px] mx-auto px-6 md:px-8 text-center mb-10">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'rgba(255,255,255,0.45)' }}>
          Tecnología y certificaciones que respaldan cada batería
        </h3>
      </section>
      <section className="w-full overflow-hidden mb-[100px] md:mb-[140px] py-4">
        <div className="flex whitespace-nowrap overflow-hidden group">
          <div className="flex items-center gap-20 animate-marquee group-hover:pause-marquee">
            {items.concat(items).map((it, i) => (
              <div key={i} className="flex items-center gap-2 font-bold text-xl uppercase tracking-tight" style={{ color: 'rgba(255,255,255,0.22)' }}>
                <span>{it.icon('w-6 h-6')}</span>
                {it.label}
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="flex items-center gap-20 animate-marquee group-hover:pause-marquee">
            {items.concat(items).map((it, i) => (
              <div key={i} className="flex items-center gap-2 font-bold text-xl uppercase tracking-tight" style={{ color: 'rgba(255,255,255,0.22)' }}>
                <span>{it.icon('w-6 h-6')}</span>
                {it.label}
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }
        .animate-marquee { display: flex; animation: marquee 40s linear infinite; min-width: 100%; }
        .group:hover .group-hover\\:pause-marquee { animation-play-state: paused; }
      `}</style>
    </>
  )
}

// ─── Por Qué Elegir XLYTE (5 círculos azules con iconos blancos) ─────────────

function PorQueElegir() {
  const items: { title: string; subtitle: string; bold: 'top' | 'bottom'; icon: React.ReactNode }[] = [
    {
      title: '6 años',
      subtitle: 'de garantía',
      bold: 'top',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-11 md:h-11">
          <circle cx="32" cy="26" r="13" />
          <path d="M22 36 L18 56 L32 49 L46 56 L42 36" />
          <path d="M27 26 L31 30 L38 22" />
        </svg>
      ),
    },
    {
      title: 'Libre',
      subtitle: 'mantenimiento',
      bold: 'top',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-11 md:h-11">
          <path d="M44 12 a8 8 0 0 0 -10 10 L18 38 a4 4 0 0 0 0 6 l2 2 a4 4 0 0 0 6 0 L42 30 a8 8 0 0 0 10 -10 l-6 6 -4 -4 z" />
          <line x1="38" y1="38" x2="50" y2="50" />
          <path d="M48 48 l6 -6 l4 4 l-6 6 z" />
        </svg>
      ),
    },
    {
      title: 'Carga',
      subtitle: 'rápida',
      bold: 'bottom',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-11 md:h-11">
          <path d="M52 32 a20 20 0 1 1 -8 -16" strokeDasharray="3 3" />
          <path d="M44 10 L44 18 L52 18" />
          <path d="M34 20 L24 34 L32 34 L28 46 L40 30 L32 30 z" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      title: 'Menor',
      subtitle: 'peso',
      bold: 'top',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-11 md:h-11">
          <path d="M26 16 a6 4 0 0 1 12 0" />
          <path d="M22 22 C 22 22, 14 30, 14 42 a14 14 0 0 0 36 0 c 0 -12 -8 -20 -8 -20 z" />
          <line x1="32" y1="32" x2="32" y2="46" />
          <path d="M27 41 L32 46 L37 41" />
        </svg>
      ),
    },
    {
      title: 'Vida útil',
      subtitle: '15 años',
      bold: 'bottom',
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-11 md:h-11">
          <path d="M32 8 L52 16 V32 c0 12 -8 20 -20 24 c -12 -4 -20 -12 -20 -24 V16 z" />
          <circle cx="32" cy="30" r="7" />
          <path d="M32 26 L32 30 L35 32" />
        </svg>
      ),
    },
  ]

  return (
    <section className="relative w-full overflow-hidden mb-[100px] md:mb-[140px]">
      {/* Decoración diagonal sutil de fondo (líneas) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-100"
        preserveAspectRatio="none"
        viewBox="0 0 1000 300"
        aria-hidden="true"
      >
        <path d="M -100 300 L 350 0 L 480 0 L 30 300 z" fill="rgba(0,101,177,0.035)" />
        <path d="M 720 0 L 1100 300 L 1230 300 L 850 0 z" fill="rgba(0,101,177,0.06)" />
      </svg>

      <div className="relative z-10 max-w-[1500px] mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="grid lg:grid-cols-[1fr_2.4fr] gap-10 lg:gap-14 items-center">

          {/* Título */}
          <div className="text-center lg:text-left">
            <p
              className="font-mono uppercase mb-2"
              style={{
                fontSize: 'clamp(0.7rem, 0.85vw, 0.85rem)',
                letterSpacing: '0.32em',
                color: 'rgba(255,255,255,0.4)',
              }}
            >
              Beneficios
            </p>
            <h2
              className="font-light leading-tight"
              style={{
                fontSize: 'clamp(1.75rem, 2.6vw, 2.25rem)',
                letterSpacing: '-0.025em',
                color: 'rgba(255,255,255,0.85)',
              }}
            >
              Por qué elegir{' '}
              <strong className="font-bold" style={{ color: '#0065B1' }}>
                X LYTE
              </strong>
            </h2>
          </div>

          {/* 5 Círculos */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-y-8 gap-x-4">
            {items.map((it, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-white mb-4 transition-transform duration-300 hover:scale-105"
                  style={{
                    background: '#0065B1',
                    boxShadow: '0 12px 30px -8px rgba(0,101,177,0.55), 0 4px 12px rgba(0,0,0,0.35)',
                  }}
                >
                  {it.icon}
                </div>
                <div className="text-sm leading-tight" style={{ color: 'rgba(255,255,255,0.92)' }}>
                  {it.bold === 'top' ? (
                    <>
                      <div className="font-bold" style={{ color: '#ffffff' }}>{it.title}</div>
                      <div className="font-light" style={{ color: 'rgba(255,255,255,0.65)' }}>{it.subtitle}</div>
                    </>
                  ) : (
                    <>
                      <div className="font-light" style={{ color: 'rgba(255,255,255,0.65)' }}>{it.title}</div>
                      <div className="font-bold" style={{ color: '#ffffff' }}>{it.subtitle}</div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Platform Overview (Producto + App con glassmorphic widget de métricas) ──

function PlatformOverview() {
  return (
    <section id="tecnologia" className="max-w-[1280px] mx-auto px-6 md:px-8 mb-[100px] md:mb-[180px]">
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
        <h2
          className="font-bold mb-5"
          style={{ color: '#ffffff', fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.1, letterSpacing: '-0.03em' }}
        >
          Producto + App. Una sola plataforma.
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.125rem', lineHeight: 1.6 }}>
          Tu batería XLYTE y la app de monitoreo trabajan en conjunto. Visualizá estado, capacidad y rendimiento desde cualquier lugar, en tiempo real.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-12">
        {/* Card 1 — Producto hardware */}
        <div
          className="rounded-2xl p-6 border h-[300px] flex flex-col justify-between relative overflow-hidden group"
          style={{ background: '#1a1a1a', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br opacity-40 group-hover:opacity-60 transition-opacity" style={{ backgroundImage: 'linear-gradient(135deg, rgba(0,101,177,0.12), rgba(14,165,233,0.18))' }} />
          <div className="flex justify-between items-start z-10">
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>{Icon.Battery('w-6 h-6')}</span>
          </div>
          <div className="z-10">
            <h4 className="text-[20px] font-semibold mb-2" style={{ color: '#ffffff' }}>Hardware industrial</h4>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>Carcasa de aluminio, BMS integrado y conectores plug & play. Diseñada para entornos hostiles.</p>
          </div>
        </div>
        {/* Card 2 — App monitoreo */}
        <div
          className="rounded-2xl p-6 border h-[300px] flex flex-col justify-between relative overflow-hidden group"
          style={{ background: '#1a1a1a', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br opacity-40 group-hover:opacity-60 transition-opacity" style={{ backgroundImage: 'linear-gradient(135deg, rgba(16,185,129,0.10), rgba(20,184,166,0.18))' }} />
          <div className="flex justify-between items-start z-10">
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>{Icon.Smart('w-6 h-6')}</span>
          </div>
          <div className="z-10">
            <h4 className="text-[20px] font-semibold mb-2" style={{ color: '#ffffff' }}>App de monitoreo</h4>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>Estado de carga, voltaje por celda y diagnóstico en tiempo real. Disponible 24/7.</p>
          </div>
        </div>
      </div>

      {/* Glassmorphic widget con métricas reales */}
      <div
        className="w-full aspect-[16/9] rounded-3xl border flex items-center justify-center overflow-hidden relative group"
        style={{ background: '#151515', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <img
          alt="Dashboard XLYTE"
          src="/producto-detalle.jpg"
          className="w-full h-full object-cover opacity-50 group-hover:opacity-65 transition-opacity duration-500"
        />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          {/* Glow backgrounds */}
          <div className="absolute w-64 h-64 rounded-full -translate-x-20 -translate-y-10" style={{ background: 'rgba(0,101,177,0.20)', filter: 'blur(80px)' }} />
          <div className="absolute w-64 h-64 rounded-full translate-x-20 translate-y-10" style={{ background: 'rgba(16,185,129,0.18)', filter: 'blur(80px)' }} />

          {/* Glass widget */}
          <div
            className="relative w-[90%] md:w-[440px] rounded-[2rem] p-6 md:p-8 flex flex-col gap-6 md:gap-7"
            style={{
              background: 'rgba(255,255,255,0.30)',
              backdropFilter: 'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              border: '1px solid rgba(255,255,255,0.45)',
              boxShadow: '0 48px 96px -24px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(255,255,255,0.4)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] mb-1" style={{ color: 'rgba(255,255,255,0.55)' }}>XLYTE LINK · BMS v3.2</span>
                <span className="text-sm font-semibold tracking-tight" style={{ color: '#ffffff' }}>Monitoreo en tiempo real</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border" style={{ background: 'rgba(16,185,129,0.15)', borderColor: 'rgba(16,185,129,0.25)' }}>
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#10b981' }} />
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#047857' }}>Online</span>
              </div>
            </div>

            {/* Spectral visualization (mock barras) */}
            <div className="flex items-end justify-between h-20 md:h-24 gap-1">
              {[25, 40, 65, 55, 85, 95, 70, 45, 60, 30, 50, 20, 35, 15].map((h, i) => (
                <div
                  key={i}
                  className="w-1 md:w-1.5 rounded-full"
                  style={{
                    height: `${h}%`,
                    background: i >= 4 && i <= 6 ? 'linear-gradient(to top, rgba(0,101,177,0.4), #0065B1)' : 'linear-gradient(to top, rgba(0,101,177,0.4), rgba(0,101,177,0.85))',
                  }}
                />
              ))}
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 py-1 md:py-2">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>SOC</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold" style={{ color: '#ffffff' }}>89</span>
                  <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>%</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>Voltaje</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold" style={{ color: '#ffffff' }}>13.26</span>
                  <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>V</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>Capacidad</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold" style={{ color: '#ffffff' }}>100</span>
                  <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Ah</span>
                </div>
              </div>
            </div>

            {/* Footer SOH */}
            <div className="flex items-center justify-between border-t pt-4 md:pt-5" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>SOH (Salud)</span>
                <span className="text-lg font-bold" style={{ color: '#0065B1' }}>99.2%</span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-lg border" style={{ color: '#ffffff', background: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.6)' }}>
                  10.000 ciclos
                </span>
                <span className="text-[9px] font-bold uppercase tracking-tight" style={{ color: 'rgba(255,255,255,0.45)' }}>Vida útil estimada</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Aplicaciones Module (2 cards grandes + 4 small) ────────────────────────

function AplicacionesModule() {
  const small = [
    { label: 'Solar', icon: Icon.Solar },
    { label: 'Industria', icon: Icon.Industry },
    { label: 'Movilidad', icon: Icon.Truck },
    { label: 'Backup', icon: Icon.Backup },
  ]
  return (
    <section id="aplicaciones" className="max-w-[1280px] mx-auto px-6 md:px-8 mb-[100px] md:mb-[180px]">
      <div className="flex items-center gap-4 mb-8">
        <span className="text-xs font-semibold tracking-[0.1em] uppercase px-3 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.10)', color: '#ffffff' }}>
          Aplicaciones
        </span>
        <div className="h-px flex-grow opacity-50" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10">
        <div className="lg:col-span-6">
          <h2 className="font-semibold leading-tight" style={{ color: '#ffffff', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
            Una sola batería para cada entorno
          </h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 flex items-end">
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.125rem', lineHeight: 1.6 }}>
            Solar residencial, instalaciones industriales, riego agrícola, vehículos eléctricos. La XLYTE Link se adapta sin perder rendimiento.
          </p>
        </div>
      </div>
      {/* 2 cards grandes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          className="rounded-2xl p-6 border h-[300px] flex flex-col justify-between relative overflow-hidden group"
          style={{ backgroundColor: '#1a1a1a', borderColor: 'rgba(255,255,255,0.08)', backgroundImage: 'url(/app-riego.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0) 100%)' }} />
          <div className="z-10 flex justify-between items-start">
            <span className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md" style={{ background: 'rgba(255,255,255,0.85)', color: '#ffffff' }}>Agro</span>
          </div>
          <div className="z-10">
            <h4 className="text-[22px] font-semibold mb-2 text-white">Riego solar autónomo</h4>
            <p className="text-sm text-white/85">Bombeo agrícola sin conexión a la red. Sistemas escalables hasta 200 Ah.</p>
          </div>
        </div>
        <div
          className="rounded-2xl p-6 border h-[300px] flex flex-col justify-between relative overflow-hidden group"
          style={{ backgroundColor: '#1a1a1a', borderColor: 'rgba(255,255,255,0.08)', backgroundImage: 'url(/app-industria.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0) 100%)' }} />
          <div className="z-10 flex justify-between items-start">
            <span className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md" style={{ background: 'rgba(255,255,255,0.85)', color: '#ffffff' }}>Industria</span>
          </div>
          <div className="z-10">
            <h4 className="text-[22px] font-semibold mb-2 text-white">Energía 24/7 sin red</h4>
            <p className="text-sm text-white/85">Torres remotas, fábricas, minería. Backup industrial con BMS activo.</p>
          </div>
        </div>
      </div>
      {/* 4 cards small */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-6">
        {small.map((s) => (
          <a
            key={s.label}
            href="#contacto"
            className="rounded-xl p-5 border flex flex-col gap-3 items-start no-underline transition-colors cursor-pointer"
            style={{ background: '#151515', borderColor: 'rgba(255,255,255,0.08)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.10)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#151515' }}
          >
            <span style={{ color: '#0065B1' }}>{s.icon('w-6 h-6')}</span>
            <span className="font-medium text-sm" style={{ color: '#ffffff' }}>{s.label}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

// ─── Monitoreo Module (2 cards 450px con app screenshot + curva) ─────────────

function MonitoreoModule() {
  return (
    <section id="monitoreo" className="max-w-[1280px] mx-auto px-6 md:px-8 mb-[100px] md:mb-[140px]">
      <div className="flex items-center gap-4 mb-8">
        <span className="text-xs font-semibold tracking-[0.1em] uppercase px-3 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.10)', color: '#ffffff' }}>
          Monitoreo
        </span>
        <div className="h-px flex-grow opacity-50" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10">
        <div className="lg:col-span-6">
          <h2 className="font-semibold leading-tight" style={{ color: '#ffffff', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
            Visualizá. Optimizá. Decidí.
          </h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 flex items-end">
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.125rem', lineHeight: 1.6 }}>
            La app XLYTE te muestra todo lo que importa: SOC, voltaje, corriente, temperatura y diagnóstico. Disponible para iOS y Android.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {/* Card 1 — app mock */}
        <div
          className="rounded-3xl p-6 md:p-8 border h-[450px] flex flex-col relative overflow-hidden group"
          style={{ background: '#1a1a1a', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity duration-500">
            <div className="w-[200px] h-[200px] rounded-full absolute -ml-20 -mt-20" style={{ background: 'linear-gradient(45deg, rgba(0,101,177,0.30), rgba(14,165,233,0.20))', filter: 'blur(60px)' }} />
            <div className="w-[200px] h-[200px] rounded-full absolute ml-20 mt-20" style={{ background: 'linear-gradient(45deg, rgba(16,185,129,0.20), rgba(20,184,166,0.20))', filter: 'blur(60px)' }} />
          </div>
          <div
            className="z-10 self-start px-4 py-2 rounded-full border text-sm font-medium mb-auto backdrop-blur-md"
            style={{ background: 'rgba(31,31,31,0.85)', borderColor: 'rgba(255,255,255,0.08)', color: '#ffffff' }}
          >
            App XLYTE · iOS + Android
          </div>
          <div
            className="z-10 mt-auto p-5 rounded-2xl border backdrop-blur-md"
            style={{ background: 'rgba(31,31,31,0.92)', borderColor: 'rgba(255,255,255,0.08)' }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#0065B1' }}>
                <span style={{ color: '#fff' }}>{Icon.Battery('w-5 h-5')}</span>
              </div>
              <div className="text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>
                <strong style={{ color: '#fff' }}>Tu batería</strong> está al 89% y en óptimo estado.
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <span className="w-2 h-2 rounded-full" style={{ background: '#10b981' }} />
              <span>Ciclo activo · 2.4 kW entregando</span>
            </div>
          </div>
        </div>
        {/* Card 2 — Curva descarga */}
        <div
          className="rounded-3xl p-6 md:p-8 border h-[450px] flex flex-col relative overflow-hidden group"
          style={{ background: '#1a1a1a', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          {/* Background chart */}
          <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-60 group-hover:opacity-80 transition-opacity duration-500">
            <div className="flex items-end gap-2 h-40 w-full px-8">
              {[30, 50, 80, 60, 40].map((h, i) => (
                <div
                  key={i}
                  className="w-full rounded-t-sm relative"
                  style={{
                    height: `${h}%`,
                    background: i === 2 ? 'rgba(0,101,177,0.25)' : 'rgba(255,255,255,0.10)',
                  }}
                >
                  {i === 2 && (
                    <div
                      className="absolute -top-3 -right-3 w-6 h-6 rounded-full flex items-center justify-center border-2"
                      style={{ background: '#0065B1', borderColor: '#1a1a1a' }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ background: '#1a1a1a' }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div
            className="z-10 self-start px-4 py-2 rounded-full border text-sm font-medium mb-auto backdrop-blur-md"
            style={{ background: 'rgba(31,31,31,0.85)', borderColor: 'rgba(255,255,255,0.08)', color: '#ffffff' }}
          >
            Analítica de uso
          </div>
          <div
            className="z-10 mt-auto p-5 rounded-2xl border backdrop-blur-md"
            style={{ background: 'rgba(31,31,31,0.92)', borderColor: 'rgba(255,255,255,0.08)' }}
          >
            <h4 className="text-[18px] font-semibold mb-1" style={{ color: '#ffffff' }}>Curva de descarga estable</h4>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              LiFePO₄ mantiene <strong style={{ color: '#fff' }}>~12.8 V</strong> durante el 90% del ciclo a 0.25C. Sin caídas progresivas.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Sign-off (CTA centrado grande) ──────────────────────────────────────────

function SignOff() {
  return (
    <section id="contacto" className="max-w-[1280px] mx-auto px-6 md:px-8 mb-[100px] md:mb-[140px] text-center flex flex-col items-center">
      <h2
        className="font-semibold mb-8 max-w-3xl leading-tight"
        style={{ color: '#ffffff', fontSize: 'clamp(2rem, 4.5vw, 3rem)', letterSpacing: '-0.025em' }}
      >
        El futuro energético arranca con XLYTE.
      </h2>
      <div className="flex flex-wrap justify-center items-center gap-4">
        <a
          href="https://wa.me/5493571317893?text=Hola,%20quiero%20consultar%20sobre%20la%20Batería%20XLYTE%20LINK"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full text-sm font-medium text-white no-underline transition-all"
          style={{ background: '#0065B1' }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9' }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
        >
          Consultar precio
        </a>
        <a
          href="mailto:info@xlyte.ar"
          className="bg-transparent border px-6 py-3 rounded-full text-sm font-medium no-underline transition-all"
          style={{ borderColor: 'rgba(255,255,255,0.22)', color: '#ffffff' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
        >
          Hablar con ventas
        </a>
      </div>
    </section>
  )
}

// ─── Footer minimal ──────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="w-full border-t mt-auto py-10 md:py-12" style={{ background: '#0a0a0a', borderColor: 'rgba(255,255,255,0.08)' }}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
        <div className="flex items-center gap-6">
          <img src="/logo-xlyte.png" alt="XLYTE Battery" className="h-8 w-auto object-contain" />
          <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
            © {new Date().getFullYear()} XLYTE · Producto Baratec · Almafuerte, Córdoba
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a href="mailto:info@xlyte.ar" className="text-sm transition-colors no-underline" style={{ color: 'rgba(255,255,255,0.6)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
          >Email</a>
          <a href="https://wa.me/5493571317893" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors no-underline" style={{ color: 'rgba(255,255,255,0.6)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
          >WhatsApp</a>
          <a href="https://xlyte.ar" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors no-underline" style={{ color: 'rgba(255,255,255,0.6)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
          >xlyte.ar</a>
          <a href="#" className="text-sm transition-colors no-underline" style={{ color: 'rgba(255,255,255,0.6)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
          >Términos</a>
        </div>
      </div>
    </footer>
  )
}

// ─── FloatingWhatsApp (fixed bottom-right, brand verde) ──────────────────────

function FloatingWhatsApp() {
  const wa = 'https://wa.me/5493571317893?text=Hola,%20quiero%20consultar%20sobre%20la%20Bater%C3%ADa%20XLYTE%20LINK'
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className="fixed z-[60] flex items-center justify-center group"
      style={{
        bottom: '24px',
        right: '24px',
        width: '62px',
        height: '62px',
        borderRadius: '999px',
        background: '#25d366',
        boxShadow: '0 12px 30px rgba(37,211,102,0.45), 0 4px 12px rgba(0,0,0,0.25)',
        transition: 'transform 250ms cubic-bezier(.22,1,.36,1), box-shadow 250ms',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.08)'
        e.currentTarget.style.boxShadow = '0 16px 40px rgba(37,211,102,0.55), 0 6px 18px rgba(0,0,0,0.3)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)'
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(37,211,102,0.45), 0 4px 12px rgba(0,0,0,0.25)'
      }}
    >
      {/* Pulse glow detrás */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: '#25d366',
          opacity: 0.65,
          animation: 'wa-pulse 2.2s ease-out infinite',
        }}
      />
      {/* Icono WhatsApp */}
      <svg className="relative w-7 h-7" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/>
      </svg>
      <style>{`
        @keyframes wa-pulse {
          0%   { transform: scale(1);   opacity: 0.65; }
          70%  { transform: scale(1.6); opacity: 0;    }
          100% { transform: scale(1.6); opacity: 0;    }
        }
      `}</style>
    </a>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────

// ─── FadeUp wrapper (envuelve una sección con animación de entrada GSAP) ─────

function FadeUp({
  children,
  delay = 0,
  yPx = 32,
  duration = 0.9,
}: {
  children: React.ReactNode
  delay?: number
  yPx?: number
  duration?: number
}) {
  const ref = useScrollFadeUp<HTMLDivElement>({ delay, yPx, duration })
  return <div ref={ref}>{children}</div>
}

export default function App() {
  useEffect(() => {
    document.body.style.background = '#0a0a0a'
    document.body.style.color = '#ffffff'
  }, [])
  return (
    <>
      <Navbar />
      <main>
        {/* Hero NO va envuelto en FadeUp (es el primer fold) */}
        <Hero />
        <FadeUp delay={0.1}><TrustMarquee /></FadeUp>
        <FadeUp><PorQueElegir /></FadeUp>
        <FadeUp><PlatformOverview /></FadeUp>
        <FadeUp><AplicacionesModule /></FadeUp>
        <FadeUp><MonitoreoModule /></FadeUp>
        <FadeUp><SignOff /></FadeUp>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

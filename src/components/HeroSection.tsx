import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationFrame } from 'framer-motion'
import Magnet from './ui/Magnet'
import JoinButton from './ui/JoinButton'
import CockroachSVG from './CockroachSVG'

const NAV_LINKS = ['Manifesto', 'Our Record', 'Scam Projects', 'Donate Chai']

const TICKER = [
  '🔴 INDIA YOUTH UNEMPLOYMENT AT 45.4% — GOVT RECOMMENDS STARTING A STARTUP',
  '⛽ PETROL REVISED FOR 68TH TIME THIS YEAR — EXPERTS CALL IT "DYNAMIC PRICING"',
  '🏥 HEALTHCARE BUDGET 1.28% OF GDP — YOGA OFFICIALLY CLASSIFIED AS SURGERY',
  '📊 FOOD INFLATION AT 8.7% — FINANCE MINISTRY SAYS JUST COOK LESS',
  '🎓 NET SEATS REDUCED BY 40% — CRITICAL THINKING DEEMED NON-ESSENTIAL SKILL',
  '🏠 1BHK IN METRO NOW ₹85 LAKH — GOVT CALLS IT "ASPIRATION ECONOMY"',
  '📱 INDIA TOPS GLOBAL INTERNET SHUTDOWN INDEX FOR 6TH CONSECUTIVE YEAR',
  '💸 ELECTORAL BONDS: ₹16,518 CR DONATED ANONYMOUSLY — NO ONE CURIOUS',
  '🏗️ 100 SMART CITIES: 6 PARTIALLY FUNCTIONAL AFTER 9 YEARS — ON TRACK',
]

const PARTICLES = [
  { id: 1,  x: 8,   y: 18,  c: '₹',  s: 26, d: 6.2, dl: 0    },
  { id: 2,  x: 85,  y: 12,  c: '₹',  s: 20, d: 7.5, dl: 1.1  },
  { id: 3,  x: 15,  y: 72,  c: '🪲', s: 18, d: 5.3, dl: 0.6  },
  { id: 4,  x: 78,  y: 62,  c: '🗳️', s: 20, d: 8.1, dl: 2.0  },
  { id: 5,  x: 48,  y: 8,   c: '₹',  s: 32, d: 6.5, dl: 1.5  },
  { id: 6,  x: 92,  y: 42,  c: '🪲', s: 22, d: 5.7, dl: 0.9  },
  { id: 7,  x: 4,   y: 54,  c: '⚡', s: 18, d: 7.2, dl: 2.4  },
  { id: 8,  x: 62,  y: 82,  c: '₹',  s: 24, d: 6.0, dl: 1.3  },
  { id: 9,  x: 36,  y: 90,  c: '📉', s: 16, d: 5.5, dl: 0.4  },
  { id: 10, x: 72,  y: 25,  c: '🏛️', s: 18, d: 8.8, dl: 3.1  },
]

export default function HeroSection() {
  const tickerRef = useRef<HTMLDivElement>(null)
  const [xOffset, setXOffset] = useState(0)

  useAnimationFrame((_t, delta) => {
    setXOffset(prev => {
      const el = tickerRef.current
      if (!el) return prev
      const w = el.scrollWidth / 2
      const next = prev - (delta / 1000) * 85
      return next <= -w ? 0 : next
    })
  })

  return (
    <section
      aria-label="Hero — Cockroach Janta Party"
      itemScope
      itemType="https://schema.org/WPHeader"
      className="relative h-screen flex flex-col overflow-hidden vhs-flicker"
      style={{ background: '#050505' }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 58%, rgba(166,255,0,0.055) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 60%, rgba(0,0,0,0.55) 100%)',
        }}
      />

      {/* ── NAVBAR ─────────────────────────────────────────────────── */}
      <motion.nav
        aria-label="Main navigation"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-20 flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
      >
        <div className="flex items-center gap-3">
          <a
            href="/"
            aria-label="Cockroach Janta Party — Home"
            className="font-black tracking-wider text-xl glitch-hover"
            data-text="CJP"
            style={{
              fontFamily: "'Anton', sans-serif",
              background: 'linear-gradient(180deg,#DFFF72 0%,#7AFF00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textDecoration: 'none',
            }}
          >
            CJP
          </a>
          <motion.span
            aria-live="polite"
            aria-label="Live broadcast indicator"
            animate={{ opacity: [1, 0.05, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[10px] font-mono px-2 py-0.5 rounded-sm uppercase tracking-wider"
            style={{
              background: 'rgba(166,255,0,0.12)',
              border: '1px solid rgba(166,255,0,0.6)',
              color: '#A6FF00',
            }}
          >
            ● LIVE
          </motion.span>
        </div>

        <ul className="hidden md:flex items-center gap-8 list-none" role="list">
          {NAV_LINKS.map(link => (
            <li key={link}>
              <motion.a
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-[#C8C8C8] uppercase tracking-[0.25em] font-medium text-xs"
                aria-label={`Navigate to ${link} section`}
                whileHover={{ color: '#A6FF00', textShadow: '0 0 22px rgba(166,255,0,0.65)' }}
              >
                {link}
              </motion.a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full"
            style={{ background: '#A6FF00', boxShadow: '0 0 8px #A6FF00' }}
          />
          <span className="text-[10px] font-mono uppercase tracking-widest hidden sm:block" style={{ color: '#A6FF00' }}>
            Broadcasting
          </span>
        </div>
      </motion.nav>

      {/* ── FLOATING PARTICLES ─────────────────────────────────────── */}
      {PARTICLES.map(p => (
        <motion.div
          key={p.id}
          className="absolute pointer-events-none select-none"
          style={{ left: `${p.x}%`, top: `${p.y}%`, fontSize: p.s, zIndex: 3 }}
          animate={{ y: [-8, -24, -8], x: [-4, 4, -4], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: p.d, delay: p.dl, repeat: Infinity, ease: 'easeInOut' }}
        >
          {p.c}
        </motion.div>
      ))}

      {/* ── HERO CONTENT ───────────────────────────────────────────── */}
      <div
        id="main-content"
        role="main"
        className="flex-1 relative flex flex-col items-center justify-center z-10 px-4 text-center"
      >
        {/* h1 — only one on the page, critical for SEO */}
        <h1
          className="relative"
          style={{ margin: 0 }}
          aria-label="Cockroach Janta Party — India's satirical political movement"
        >
          {['COCKROACH', 'JANTA PARTY'].map((line, li) => (
            <div key={line} className="overflow-hidden leading-none">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.35 + li * 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="party-gradient-text font-black uppercase leading-none glitch-hover"
                data-text={line}
                style={{
                  fontFamily: "'Anton', 'Kanit', sans-serif",
                  fontSize: 'clamp(3.2rem, 14vw, 11.5rem)',
                  letterSpacing: '-0.025em',
                  lineHeight: 0.9,
                  display: 'block',
                }}
              >
                {line}
              </motion.span>
            </div>
          ))}
        </h1>

        {/* Subheading — more impactful */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-5 uppercase font-medium"
          style={{
            color: '#BFBFBF',
            letterSpacing: '0.28em',
            fontSize: 'clamp(0.6rem, 1.4vw, 0.9rem)',
          }}
        >
          we survive every government. you're living proof.
        </motion.p>

        {/* Cockroach mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.4, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute pointer-events-none"
          style={{
            width: 'clamp(110px, 17vw, 270px)',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -54%)',
            zIndex: 6,
          }}
        >
          <Magnet strength={28}>
            <motion.div
              animate={{ y: [-8, 12, -8], rotate: [-1.5, 1.5, -1.5], scale: [1, 1.02, 1] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ filter: 'drop-shadow(0 0 45px rgba(166,255,0,0.22)) drop-shadow(0 10px 30px rgba(0,0,0,0.5))' }}
            >
              <CockroachSVG />
            </motion.div>
          </Magnet>
        </motion.div>

        {/* Sticker: 100% Corruption Free */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: -14 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="absolute hidden lg:flex flex-col items-center justify-center"
          style={{
            right: '13%', top: '28%',
            width: 105, height: 105,
            borderRadius: '50%',
            border: '2.5px solid #A6FF00',
            background: 'rgba(166,255,0,0.07)',
            zIndex: 7,
          }}
        >
          <span className="text-center font-bold uppercase leading-tight" style={{ fontSize: 9, color: '#A6FF00', letterSpacing: '0.08em' }}>
            100%<br />CORRUPTION<br />FREE*
          </span>
          <span style={{ fontSize: 7, color: '#A6FF00', opacity: 0.7 }}>*T&C APPLY</span>
        </motion.div>

        {/* Election Commission stamp */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: 15 }}
          animate={{ opacity: 0.65, scale: 1, rotate: 10 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="absolute hidden lg:block"
          style={{ left: '10%', top: '30%', border: '3px solid #C44900', borderRadius: 4, padding: '7px 11px', zIndex: 7 }}
        >
          <span className="block text-center font-mono font-bold uppercase leading-tight" style={{ fontSize: 9, color: '#C44900', letterSpacing: '0.1em' }}>
            ELECTION<br />COMMISSION<br />APPROVED
          </span>
        </motion.div>

        {/* Live unemployment counter */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 0.9, x: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="absolute hidden xl:block"
          style={{ right: '5%', bottom: '22%', zIndex: 7 }}
        >
          <div className="font-mono text-right" style={{ fontSize: 10 }}>
            <div className="uppercase tracking-widest mb-1" style={{ color: '#555', fontSize: 9 }}>Youth Unemployed</div>
            <UnemployedCounter />
            <div style={{ color: '#555', fontSize: 8, marginTop: 2 }}>live estimate · 45.4% rate</div>
          </div>
        </motion.div>
      </div>

      {/* ── BOTTOM BAR ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        className="relative z-20 flex items-center justify-between px-6 md:px-10 pb-5 md:pb-7 pt-3"
        style={{ borderTop: '1px solid rgba(166,255,0,0.1)' }}
      >
        <p className="text-[10px] uppercase tracking-widest hidden md:block shrink-0" style={{ color: '#555' }}>
          Survival politics for a broken system.
        </p>

        <div className="flex-1 overflow-hidden mx-0 md:mx-6 relative">
          <span
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider hidden sm:block"
            style={{ background: '#C44900' }}
          >
            BREAKING
          </span>
          <div className="overflow-hidden ml-0 sm:ml-20">
            <div
              ref={tickerRef}
              className="flex gap-14 whitespace-nowrap"
              style={{
                transform: `translateX(${xOffset}px)`,
                fontSize: 11, color: '#A6FF00',
                fontFamily: 'monospace', willChange: 'transform',
              }}
            >
              {[...TICKER, ...TICKER].map((msg, i) => (
                <span key={i} className="inline-flex items-center gap-2">{msg}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="shrink-0 ml-4"><JoinButton /></div>
      </motion.div>
    </section>
  )
}

function UnemployedCounter() {
  const BASE = 94_300_000
  const [count, setCount] = useState(BASE)
  useEffect(() => {
    const id = setInterval(() => setCount(c => c + Math.floor(Math.random() * 3) + 1), 600)
    return () => clearInterval(id)
  }, [])
  return (
    <div style={{ fontSize: 15, fontWeight: 'bold', color: '#C44900' }}>
      {count.toLocaleString('en-IN')}
    </div>
  )
}

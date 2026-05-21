import { useRef, useState } from 'react'
import { motion, useAnimationFrame } from 'framer-motion'
import { Globe, MessageSquare, FileText, Coffee } from 'lucide-react'
import FadeIn from './ui/FadeIn'

const DISCLAIMERS = [
  '⚠ This site is political satire — all statistics are cited from official government sources',
  '📊 Youth unemployment: 45.4% — CMIE, Q3 2024',
  '⛽ Petrol excise duty: ₹19.90/L — contributes ₹3.8L Cr annually to treasury',
  '🏥 India healthcare budget: 1.28% of GDP — WHO minimum recommendation: 5%',
  '💸 Electoral bonds declared unconstitutional — Supreme Court, Feb 2024',
  '📡 Internet shutdowns: 116 in 2023 — #1 globally for 6th consecutive year',
  '🏠 PMAY: 76 lakh families still awaiting homes as of FY2024 — PIB data',
  '🎓 Skill India placement rate: 4.6% — Standing Committee on Labour Report 2024',
  '🏗️ Smart Cities Mission: 9 years, ₹2L Cr spent, 6% complete — CAG Audit 2024',
  '🌾 Average farmer net income: ₹27/day — NABARD Financial Inclusion Survey 2022',
]

const FOOTER_LINKS = [
  { icon: Globe, label: 'Instagram', href: '#' },
  { icon: MessageSquare, label: 'Discord', href: '#' },
  { icon: FileText, label: 'Manifesto PDF', href: '#' },
  { icon: Coffee, label: 'Donate Maggie', href: '#' },
]

export default function FooterSection() {
  const tickerRef = useRef<HTMLDivElement>(null)
  const [xOff, setXOff] = useState(0)

  useAnimationFrame((_t, delta) => {
    setXOff(prev => {
      const el = tickerRef.current
      if (!el) return prev
      const w = el.scrollWidth / 2
      const next = prev - (delta / 1000) * 70
      return next <= -w ? 0 : next
    })
  })

  return (
    <footer
      role="contentinfo"
      aria-label="Cockroach Janta Party — site footer"
      itemScope
      itemType="https://schema.org/WPFooter"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #050505 0%, #000000 100%)',
        borderRadius: '50px 50px 0 0',
        paddingTop: 'clamp(5rem,10vw,8rem)',
        paddingBottom: 0,
        marginTop: '-2px',
      }}
    >
      {/* Ambient green glow at top */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: 300,
          background: 'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(166,255,0,0.06) 0%, transparent 80%)',
        }}
      />

      {/* Horizontal scan line */}
      <motion.div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ height: 1, background: 'rgba(166,255,0,0.12)', top: '18%' }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">

        {/* ── UNDER SURVEILLANCE badge ─── */}
        <FadeIn>
          <div className="flex justify-center mb-10">
            <motion.div
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.3, repeat: Infinity }}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full font-mono uppercase tracking-widest"
              style={{
                border: '1px solid rgba(196,73,0,0.5)',
                background: 'rgba(196,73,0,0.08)',
                color: '#C44900',
                fontSize: 10,
              }}
            >
              <span className="text-sm">📡</span>
              UNDER SURVEILLANCE
            </motion.div>
          </div>
        </FadeIn>

        {/* ── MAIN HEADING ─── */}
        <FadeIn delay={0.1}>
          <h2
            className="party-gradient-text text-center font-black uppercase leading-none"
            style={{
              fontFamily: "'Anton', 'Kanit', sans-serif",
              fontSize: 'clamp(3rem, 10vw, 9.5rem)',
              letterSpacing: '-0.02em',
              marginBottom: '1.5rem',
            }}
          >
            LONG LIVE<br />THE SWARM
          </h2>
        </FadeIn>

        {/* Subtext */}
        <FadeIn delay={0.2}>
          <p
            className="text-center uppercase tracking-widest font-medium"
            style={{
              color: '#888',
              fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)',
              letterSpacing: '0.3em',
              marginBottom: '4rem',
            }}
          >
            not affiliated with any functioning democracy.
          </p>
        </FadeIn>

        {/* ── STATS ROW ─── */}
        <FadeIn delay={0.3}>
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px mb-16"
            style={{ border: '1px solid rgba(166,255,0,0.1)', borderRadius: 20, overflow: 'hidden' }}
          >
            {[
              { label: 'Youth Unemployed',        val: '9.4 CR'  },
              { label: 'Fuel Revisions 2023',     val: '68×'     },
              { label: 'Internet Shutdowns 2023', val: '116'     },
              { label: 'PMAY Families Waiting',   val: '76 L'    },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center py-7 px-4 text-center"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                <span
                  className="font-black leading-none mb-2"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
                    background: 'linear-gradient(180deg,#DFFF72 0%,#7AFF00 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.val}
                </span>
                <span
                  className="uppercase tracking-wider font-medium"
                  style={{ color: '#888', fontSize: 9, fontFamily: 'monospace' }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* ── LINKS ─── */}
        <FadeIn delay={0.35}>
          <nav aria-label="CJP social and document links">
            <ul role="list" className="flex flex-wrap items-center justify-center gap-4 mb-16" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {FOOTER_LINKS.map(link => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    aria-label={`CJP ${link.label}`}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full font-medium uppercase tracking-wider text-xs"
                    style={{
                      border: '1px solid rgba(166,255,0,0.25)',
                      color: '#888',
                      background: 'rgba(255,255,255,0.03)',
                      fontFamily: 'monospace',
                      letterSpacing: '0.12em',
                    }}
                    whileHover={{
                      color: '#A6FF00',
                      borderColor: 'rgba(166,255,0,0.6)',
                      background: 'rgba(166,255,0,0.06)',
                      y: -2,
                    }}
                    transition={{ duration: 0.18 }}
                  >
                    <link.icon size={13} aria-hidden="true" />
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>
        </FadeIn>

        {/* ── LEGAL DISCLAIMERS ─── */}
        <FadeIn delay={0.4}>
          <aside
            aria-label="Legal disclaimer and data citations"
            className="rounded-2xl p-5 mb-12 font-mono"
            style={{
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.07)',
              color: '#666',
              fontSize: 9,
              lineHeight: 2,
            }}
          >
            <p style={{ color: '#888', marginBottom: 6, letterSpacing: '0.15em' }}>LEGAL DISCLAIMER & FINE PRINT:</p>
            <p>
              CJP (Cockroach Janta Party) is a satirical, fictional political party created for entertainment
              purposes only. All names, promises, slogans, projects, and manifestos are purely fictional and
              intended as political satire. Any resemblance to real parties, politicians, or events is coincidental
              and also intentional. CJP does not actually contest elections, collect donations, or operate WiFi routers.
              The party is not registered with the Election Commission of India, any state commission, or any galactic
              federation. Chai consumption is real and encouraged. Corruption is bad. Vote responsibly (in real elections).
            </p>
            <p style={{ marginTop: 8, color: '#555' }}>
              © 2024 Cockroach Janta Party Pvt. Ltd. | GST: SURVIVAL-2024-XXX | PAN: COCKR8888A |
              Registered Office: Somewhere beneath your floorboards. All statistics sourced from official government
              reports, CAG audits, CMIE, NABARD, NPPA, and Parliamentary Standing Committee publications.
            </p>
          </aside>
        </FadeIn>
      </div>

      {/* ── TICKER TAPE ─── */}
      <div
        role="marquee"
        aria-label="Data citations ticker — scrolling governance statistics"
        aria-live="off"
        className="relative overflow-hidden py-4"
        style={{
          borderTop: '1px solid rgba(166,255,0,0.12)',
          borderBottom: '1px solid rgba(166,255,0,0.12)',
          background: 'rgba(166,255,0,0.04)',
        }}
      >
        <div
          ref={tickerRef}
          className="flex gap-12 whitespace-nowrap"
          style={{
            transform: `translateX(${xOff}px)`,
            fontSize: 10,
            color: '#A6FF00',
            fontFamily: 'monospace',
            letterSpacing: '0.15em',
            willChange: 'transform',
          }}
        >
          {[...DISCLAIMERS, ...DISCLAIMERS].map((d, i) => (
            <span key={i} className="inline-flex items-center gap-3">
              {d}
              <span style={{ color: 'rgba(166,255,0,0.3)' }}>★</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── BOTTOM BAR ─── */}
      <div
        className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 md:px-10 py-5"
        style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        itemScope
        itemType="https://schema.org/Organization"
      >
        <span
          itemProp="name"
          aria-label="Cockroach Janta Party"
          className="font-black tracking-widest"
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 13,
            background: 'linear-gradient(180deg,#DFFF72 0%,#7AFF00 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          CJP
        </span>
        <span style={{ color: '#666', fontSize: 10, fontFamily: 'monospace' }}>
          Built with chai, cited data, and political satire.
        </span>
        <motion.span
          aria-label="CJP motto — We survive."
          animate={{ opacity: [1, 0.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ color: '#555', fontSize: 10, fontFamily: 'monospace' }}
        >
          🪳 WE SURVIVE.
        </motion.span>
      </div>
    </footer>
  )
}

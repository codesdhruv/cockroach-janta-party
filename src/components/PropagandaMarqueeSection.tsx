import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from './ui/FadeIn'

interface PCard {
  id: number
  bg: string
  accent: string
  headline: string
  sub: string
  badge: string
  badgeBg: string
  stat?: string
  statLabel?: string
}

const CARDS: PCard[] = [
  {
    id: 1, bg: '#0D0000', accent: '#FF4444',
    headline: 'YOUTH UNEMPLOYMENT: 45.4%',
    sub: 'highest since 1983 — govt confident',
    badge: 'BREAKING', badgeBg: '#FF4444',
    stat: '9.43 CR', statLabel: 'youth without jobs',
  },
  {
    id: 2, bg: '#050505', accent: '#A6FF00',
    headline: 'PETROL REVISED 68 TIMES',
    sub: 'international prices fell 30% — yours didn\'t',
    badge: 'LIVE', badgeBg: '#A6FF00',
    stat: '₹106/L', statLabel: 'Mumbai pump price',
  },
  {
    id: 3, bg: '#000D1A', accent: '#00D4FF',
    headline: 'INTERNET SHUTDOWN WORLD #1',
    sub: '116 shutdowns in 2023 — india leads globally',
    badge: 'RECORD', badgeBg: '#00D4FF',
    stat: '116', statLabel: 'shutdowns in 2023',
  },
  {
    id: 4, bg: '#100A00', accent: '#FFD84D',
    headline: 'HEALTHCARE: 1.28% OF GDP',
    sub: 'lowest among G20 nations — yoga covers the gap',
    badge: 'POLICY', badgeBg: '#FFD84D',
    stat: '1.28%', statLabel: 'health budget / GDP',
  },
  {
    id: 5, bg: '#080010', accent: '#FF00A8',
    headline: 'ELECTORAL BONDS: ₹16,518 CR',
    sub: 'anonymous donations to political parties — legal',
    badge: 'EXCLUSIVE', badgeBg: '#FF00A8',
    stat: '₹16,518 CR', statLabel: 'untraceable donations',
  },
  {
    id: 6, bg: '#050505', accent: '#DFFF72',
    headline: 'METRO RENT UP 340% IN 5 YRS',
    sub: '₹15,000/month for a 1BHK corner in Mumbai',
    badge: 'HOUSING', badgeBg: '#DFFF72',
    stat: '340%', statLabel: 'rent increase 2019–24',
  },
  {
    id: 7, bg: '#0A0000', accent: '#FF8C00',
    headline: '100 SMART CITIES: 6 DONE',
    sub: '₹2 lakh crore allocated — 9 years later: 6% complete',
    badge: 'PROGRESS', badgeBg: '#FF8C00',
    stat: '6 / 100', statLabel: 'cities functional',
  },
  {
    id: 8, bg: '#050505', accent: '#C44900',
    headline: 'FOOD INFLATION AT 8.7%',
    sub: 'dal, vegetable, milk prices at decade high',
    badge: 'ECONOMY', badgeBg: '#C44900',
    stat: '8.7%', statLabel: 'food inflation rate',
  },
  {
    id: 9, bg: '#000A06', accent: '#A6FF00',
    headline: 'SKILL INDIA: 4.6% PLACED',
    sub: '4.74 cr certified — 22 lakh actually employed',
    badge: 'MISSION', badgeBg: '#A6FF00',
    stat: '4.6%', statLabel: 'placement rate',
  },
  {
    id: 10, bg: '#0A0010', accent: '#B070FF',
    headline: 'FARM INCOME: ₹27/DAY AVG',
    sub: '86% of farmers are small/marginal — average net income',
    badge: 'RURAL', badgeBg: '#B070FF',
    stat: '₹27/day', statLabel: 'avg. farmer net income',
  },
]

const ROW1 = [...CARDS, ...CARDS]
const ROW2 = [...[...CARDS].reverse(), ...[...CARDS].reverse()]

function isDark(hex: string) {
  // Check if text on this badge needs to be black
  return ['#A6FF00', '#DFFF72', '#00D4FF', '#FFD84D', '#FF8C00'].includes(hex)
}

function PropCard({ card }: { card: PCard }) {
  return (
    <motion.div
      className="relative shrink-0 rounded-3xl overflow-hidden"
      style={{
        width: 'clamp(310px, 28vw, 420px)',
        height: 'clamp(190px, 18vw, 270px)',
        background: card.bg,
        border: `1px solid ${card.accent}28`,
      }}
      whileHover={{
        scale: 1.04,
        rotate: (card.id % 2 === 0 ? 1 : -1) * 0.7,
        boxShadow: `0 0 40px ${card.accent}30`,
        zIndex: 10,
      }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
    >
      {/* BG pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${card.accent}06 0px, ${card.accent}06 1px, transparent 1px, transparent 10px)`,
        }}
      />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: card.accent }} />

      {/* BADGE */}
      <div className="absolute top-4 right-4">
        <span
          className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded font-mono"
          style={{ background: card.badgeBg, color: isDark(card.badgeBg) ? '#050505' : '#FFFFFF' }}
        >
          {card.badge}
        </span>
      </div>

      {/* STAT (top-left) */}
      {card.stat && (
        <div className="absolute top-4 left-4">
          <div
            className="font-black leading-none"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
              color: card.accent,
              textShadow: `0 0 30px ${card.accent}60`,
            }}
          >
            {card.stat}
          </div>
          {card.statLabel && (
            <div className="font-mono uppercase tracking-wider" style={{ fontSize: 8, color: card.accent, opacity: 0.8, marginTop: 2 }}>
              {card.statLabel}
            </div>
          )}
        </div>
      )}

      {/* Card body — bottom */}
      <div className="absolute inset-x-0 bottom-0 p-5 pt-4">
        <h3
          className="font-black uppercase leading-tight mb-1"
          style={{
            fontFamily: "'monospace', 'Kanit', sans-serif",
            color: '#FFFFFF',
            fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
            letterSpacing: '-0.01em',
          }}
        >
          {card.headline}
        </h3>
        <p
          className="uppercase font-medium"
          style={{ color: '#CCCCCC', fontSize: 9, letterSpacing: '0.16em', fontFamily: 'monospace' }}
        >
          {card.sub}
        </p>
      </div>

      {/* Bottom glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${card.accent}50, transparent)` }}
      />
    </motion.div>
  )
}

export default function PropagandaMarqueeSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const row1X = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const row2X = useTransform(scrollYProgress, [0, 1], ['-8%', '0%'])

  return (
    <section
      ref={ref}
      aria-label="India governance data — propaganda archive"
      className="relative overflow-hidden"
      style={{ background: '#050505', paddingTop: '7rem', paddingBottom: '4rem' }}
    >
      <FadeIn>
        <p
          className="text-center uppercase tracking-[0.4em] font-medium mb-10"
          style={{ color: '#444', fontSize: 11, fontFamily: 'monospace' }}
        >
          — THE NUMBERS THEY DON'T SHOW IN PRIMETIME —
        </p>
      </FadeIn>

      <motion.div style={{ x: row1X }} className="mb-4">
        <div className="flex animate-marquee marquee-track" style={{ width: 'max-content', gap: '1rem' }}>
          {ROW1.map((card, i) => <PropCard key={`r1-${i}`} card={card} />)}
        </div>
      </motion.div>

      <motion.div style={{ x: row2X }}>
        <div className="flex animate-marquee-rev marquee-track" style={{ width: 'max-content', gap: '1rem' }}>
          {ROW2.map((card, i) => <PropCard key={`r2-${i}`} card={card} />)}
        </div>
      </motion.div>
    </section>
  )
}

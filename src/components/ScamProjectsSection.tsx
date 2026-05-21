import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import PropagandaButton from './ui/PropagandaButton'
import FadeIn from './ui/FadeIn'

interface Project {
  num: string
  title: string
  category: string
  tagline: string
  desc: string
  accent: string
  visual: React.ReactNode
}

/* ── VISUAL PANELS ──────────────────────────────────────────── */

function TimelineVisual({ accent }: { accent: string }) {
  const milestones = [
    { year: '2015', label: '100 Smart Cities Announced', done: true  },
    { year: '2018', label: 'First Deadline (Missed)',    done: false },
    { year: '2020', label: '"Revised Roadmap" Released', done: false },
    { year: '2023', label: '6 Cities Partially Done',   done: false },
    { year: '2025', label: 'New Deadline Set',           done: false },
  ]
  return (
    <div className="rounded-2xl p-5 h-full font-mono" style={{ background: 'rgba(0,0,0,0.4)', border: `1px solid ${accent}28` }}>
      <p className="uppercase tracking-widest mb-4" style={{ color: accent, fontSize: 8 }}>PROJECT TIMELINE</p>
      <div className="space-y-2.5">
        {milestones.map((m, i) => (
          <div key={i} className="flex items-center gap-3">
            <span style={{ color: m.done ? accent : '#333', fontSize: 9, minWidth: 30, fontWeight: 'bold' }}>{m.year}</span>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: m.done ? accent : '#2A2A2A', border: `1px solid ${accent}40`, flexShrink: 0, display: 'block' }} />
            <span style={{ color: m.done ? '#C8C8C8' : '#555', fontSize: 9, lineHeight: 1.3 }}>{m.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 font-mono uppercase text-center" style={{ borderTop: `1px solid ${accent}20`, color: accent, fontSize: 8 }}>
        STATUS: 6% COMPLETE (₹2L CR SPENT)
      </div>
    </div>
  )
}

function BudgetVisual({ accent }: { accent: string }) {
  const bars = [
    { label: 'Houses Announced',     pct: 100, val: '2.95 Cr',  color: accent   },
    { label: '"Completed"',          pct: 74,  val: '2.19 Cr',  color: '#FFD84D' },
    { label: 'Families Still Waiting', pct: 26, val: '76 Lakh',  color: '#C44900' },
    { label: 'Problem Actually Solved', pct: 3, val: '~3%',      color: '#333'   },
  ]
  return (
    <div className="rounded-2xl p-5 h-full" style={{ background: 'rgba(0,0,0,0.4)', border: `1px solid ${accent}28` }}>
      <p className="font-mono uppercase tracking-widest mb-4" style={{ color: accent, fontSize: 8 }}>PMAY PROGRESS FY2024</p>
      {bars.map((b, i) => (
        <div key={i} className="mb-3">
          <div className="flex justify-between mb-1" style={{ fontSize: 9, color: '#888', fontFamily: 'monospace' }}>
            <span>{b.label}</span>
            <span style={{ color: b.color }}>{b.val}</span>
          </div>
          <div className="rounded-full overflow-hidden" style={{ height: 5, background: 'rgba(255,255,255,0.05)' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${b.pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.18 }}
              className="h-full rounded-full"
              style={{ background: b.color }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function SkillVisual({ accent }: { accent: string }) {
  const stats = [
    { label: 'Certified',       val: '4.74 Cr', bar: 100, color: accent    },
    { label: 'Placed in Jobs',  val: '22 Lakh',  bar: 4.6, color: '#C44900' },
    { label: 'Avg. Package',    val: '₹8,200/mo', bar: 20, color: '#FFD84D' },
    { label: 'Course Relevance',val: 'Low',       bar: 15, color: '#555'   },
  ]
  return (
    <div className="rounded-2xl p-5 h-full font-mono" style={{ background: 'rgba(0,0,0,0.4)', border: `1px solid ${accent}28`, fontSize: 10 }}>
      <p className="uppercase tracking-widest mb-4" style={{ color: accent, fontSize: 8 }}>SKILL INDIA DASHBOARD</p>
      {stats.map((s, i) => (
        <div key={i} className="mb-3">
          <div className="flex justify-between mb-1" style={{ fontSize: 9, color: '#888' }}>
            <span>{s.label}</span>
            <span style={{ color: s.color }}>{s.val}</span>
          </div>
          <div className="rounded-full overflow-hidden" style={{ height: 5, background: 'rgba(255,255,255,0.05)' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${s.bar}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: i * 0.2 }}
              className="h-full rounded-full"
              style={{ background: s.color }}
            />
          </div>
        </div>
      ))}
      <div style={{ color: '#C44900', fontSize: 8, marginTop: 8 }}>
        PLACEMENT RATE: 4.6% — CERTIFICATION RATE: 100%
      </div>
    </div>
  )
}

/* ── PROJECT DATA ───────────────────────────────────────────── */

const PROJECTS: Project[] = [
  {
    num:      '01',
    title:    'Smart Cities Mission',
    category: 'URBAN DEVELOPMENT INITIATIVE',
    tagline:  '₹2 lakh crore. 9 years. 6% done.',
    desc:
      '100 cities were selected in 2015 with grand promises of smart infrastructure, digital governance, and efficient urban mobility. After 9 years and ₹2,05,000 crore allocated, approximately 6 cities have partially functional components. The 2023 deadline was extended to 2025. The 2025 deadline is expected to be extended to whenever questions stop.',
    accent:   '#A6FF00',
    visual:   <TimelineVisual accent="#A6FF00" />,
  },
  {
    num:      '02',
    title:    'PM Awaas Yojana',
    category: 'AFFORDABLE HOUSING MISSION',
    tagline:  '2.95 crore promised. 76 lakh families still waiting.',
    desc:
      'The Pradhan Mantri Awaas Yojana promised 2.95 crore pucca homes by 2022. As of FY24, 2.19 crore are classified as "completed" — a classification that includes homes where only the foundation has been laid. 76 lakh families remain on the waiting list. The budget allocation for the scheme has been fully utilised. The families, however, have not been fully housed.',
    accent:   '#FFD84D',
    visual:   <BudgetVisual accent="#FFD84D" />,
  },
  {
    num:      '03',
    title:    'Skill India Mission',
    category: 'EMPLOYMENT GENERATION PROGRAM',
    tagline:  '4.74 crore certified. 4.6% actually placed.',
    desc:
      'The government certified 4.74 crore people under Skill India — a number that sounds impressive until you check placement data. 22 lakh were placed in actual jobs (4.6%). Average salary: ₹8,200/month. Course content has faced repeated criticism for being outdated, irrelevant to market demand, and focused on Microsoft Office 2003 proficiency in the age of AI. The certificate is real. The employment is aspirational.',
    accent:   '#FF00A8',
    visual:   <SkillVisual accent="#FF00A8" />,
  },
]

/* ── CARD COMPONENT ─────────────────────────────────────────── */

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.25, 1], [0, 1, 1])

  return (
    <motion.article
      ref={ref}
      aria-label={`Project ${project.num}: ${project.title} — ${project.tagline}`}
      itemScope
      itemType="https://schema.org/GovernmentService"
      style={{ position: 'sticky', top: `${80 + index * 20}px`, opacity, zIndex: index + 1 }}
      className="w-full mx-auto"
    >
      <div
        className="rounded-[50px] overflow-hidden p-8 md:p-10"
        style={{
          background: 'rgba(255,255,255,0.018)',
          border: `2px solid ${project.accent}`,
          boxShadow: `0 0 60px ${project.accent}10, inset 0 0 40px rgba(0,0,0,0.3)`,
          backdropFilter: 'blur(8px)',
        }}
      >
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div className="flex items-start gap-5">
            {/* Number */}
            <span
              className="font-black leading-none shrink-0"
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(3.5rem, 7vw, 6rem)',
                background: `linear-gradient(180deg, ${project.accent} 0%, ${project.accent}55 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1,
              }}
            >
              {project.num}
            </span>

            <div className="pt-2">
              <span
                className="inline-block text-[9px] font-mono font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-3"
                style={{ border: `1px solid ${project.accent}45`, color: project.accent, background: `${project.accent}10` }}
              >
                {project.category}
              </span>
              <h3
                className="font-black uppercase leading-tight"
                style={{
                  fontFamily: "'Anton', 'Kanit', sans-serif",
                  color: '#E8E8E8',
                  fontSize: 'clamp(1.4rem, 3.5vw, 2.5rem)',
                  letterSpacing: '-0.01em',
                }}
              >
                {project.title}
              </h3>
              <p
                className="mt-1.5 font-mono uppercase tracking-wider"
                style={{ color: project.accent, fontSize: 11, opacity: 0.8 }}
              >
                {project.tagline}
              </p>
            </div>
          </div>

          <div className="shrink-0 self-start mt-1">
            <PropagandaButton accentColor={project.accent} />
          </div>
        </div>

        {/* Description + visual */}
        <div className="grid md:grid-cols-[1fr_280px] gap-6 items-start">
          <p style={{ color: '#ABABAB', fontSize: 'clamp(0.88rem, 1.55vw, 1rem)', lineHeight: 1.75 }}>
            {project.desc}
          </p>
          <div style={{ height: 175 }}>{project.visual}</div>
        </div>

        {/* Footer */}
        <div className="mt-8" style={{ height: 1, background: `linear-gradient(90deg, transparent, ${project.accent}45, transparent)` }} />
        <div
          className="mt-4 flex justify-between items-center font-mono uppercase"
          style={{ fontSize: 9, color: `${project.accent}45`, letterSpacing: '0.15em' }}
        >
          <span>CJP DECLASSIFIED — ALL DATA CITED FROM GOVT. SOURCES</span>
          <span>OP-{project.num}/2024</span>
        </div>
      </div>
    </motion.article>
  )
}

/* ── SECTION ────────────────────────────────────────────────── */

export default function ScamProjectsSection() {
  return (
    <section
      id="scam-projects"
      className="relative"
      style={{
        background: '#050505',
        borderRadius: '50px 50px 0 0',
        padding: 'clamp(4rem,8vw,6rem) clamp(1.25rem,4vw,2.5rem)',
        marginTop: '-2px',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 30% at 50% 0%, rgba(166,255,0,0.04) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <FadeIn>
          <div className="mb-16 text-center">
            <p className="uppercase tracking-[0.4em] font-medium mb-4" style={{ color: '#444', fontSize: 11, fontFamily: 'monospace' }}>
              — FLAGSHIP PROGRAMMES, ACTUAL RESULTS —
            </p>
            <h2
              className="party-gradient-text font-black uppercase leading-none"
              style={{ fontFamily: "'Anton', 'Kanit', sans-serif", fontSize: 'clamp(3rem, 9vw, 8rem)', letterSpacing: '-0.02em' }}
            >
              TOP OPERATIONS
            </h2>
            <p className="mt-4 mx-auto max-w-xl" style={{ color: '#888', fontSize: 'clamp(0.88rem, 1.5vw, 0.98rem)', lineHeight: 1.65 }}>
              Real government projects. Real budget allocations. Real outcomes — or the absence thereof.
              All data sourced from CAG reports, parliamentary standing committees, and government dashboards.
            </p>
          </div>
        </FadeIn>

        <div style={{ paddingBottom: '4rem' }}>
          {PROJECTS.map((project, i) => (
            <div key={project.num} style={{ marginBottom: i < PROJECTS.length - 1 ? '2rem' : 0 }}>
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

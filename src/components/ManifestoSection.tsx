import { motion } from 'framer-motion'
import FadeIn from './ui/FadeIn'
import AnimatedText from './ui/AnimatedText'
import JoinButton from './ui/JoinButton'

const MANIFESTO_BULLETS = [
  {
    num: '01',
    title: 'Universal Mental Health Coverage',
    tag: 'Health',
    tagColor: '#A6FF00',
    desc: 'India has 0.3 psychiatrists per 1 lakh population vs the global average of 1.7. 83% of workers report chronic burnout. We\'ll fund what the government won\'t.',
    source: '— NIMHANS, 2023',
  },
  {
    num: '02',
    title: 'Fuel Price Moratorium',
    tag: 'Economy',
    tagColor: '#FFD84D',
    desc: 'Petrol was revised 68 times in 2023 while global crude prices fell 30%. Excise duty on fuel contributes ₹3.8 lakh crore to the treasury. We call it what it is.',
    source: '— Petroleum Planning & Analysis Cell',
  },
  {
    num: '03',
    title: 'Affordable Housing Reality Check',
    tag: 'Housing',
    tagColor: '#FF00A8',
    desc: '₹85 lakh for a 1BHK in Delhi. Average urban salary: ₹35,000/month. PMAY missed 76 lakh families as of FY24. We won\'t pretend this is an \'aspiration economy\'.',
    source: '— NHB Report 2024',
  },
  {
    num: '04',
    title: 'Honest Employment Numbers',
    tag: 'Labour',
    tagColor: '#FF8C00',
    desc: 'The gig economy employs 7.7 crore workers with zero PF, no ESI, and no job security. Pakora-selling is not GDP growth. We demand proper labour statistics.',
    source: '— CMIE Labour Report Q3 2024',
  },
  {
    num: '05',
    title: 'Generic Medicine Access Mandate',
    tag: 'Healthcare',
    tagColor: '#00D4FF',
    desc: 'Brand-name drugs are priced 500–900% above Jan Aushadhi equivalents. India has 12,500 Jan Aushadhi stores — less than one per 10 villages. We will expand this.',
    source: '— NPPA Pricing Data 2024',
  },
]

const FLOATERS = [
  { icon: '🏥', x: 5,   y: 12,  r: -22, d: 6   },
  { icon: '📉', x: 88,  y: 8,   r: 15,  d: 7.5 },
  { icon: '🏠', x: 3,   y: 55,  r: 8,   d: 5.5 },
  { icon: '⚖️', x: 92,  y: 48,  r: -12, d: 8   },
  { icon: '🌾', x: 50,  y: 92,  r: 5,   d: 6.5 },
  { icon: '🏗️', x: 78,  y: 85,  r: 20,  d: 7   },
  { icon: '📊', x: 18,  y: 78,  r: -8,  d: 5   },
]

export default function ManifestoSection() {
  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-heading"
      itemScope
      itemType="https://schema.org/Article"
      className="relative min-h-screen overflow-hidden"
      style={{ background: '#050505', padding: 'clamp(4rem,8vw,7rem) clamp(1.25rem,5vw,2.5rem)' }}
    >
      {FLOATERS.map((f, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none select-none text-2xl"
          style={{ left: `${f.x}%`, top: `${f.y}%`, rotate: f.r, zIndex: 0 }}
          animate={{ y: [-10, 14, -10], rotate: [f.r - 4, f.r + 4, f.r - 4], opacity: [0.1, 0.22, 0.1] }}
          transition={{ duration: f.d, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        >
          {f.icon}
        </motion.div>
      ))}

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 55% at 50% 40%, rgba(166,255,0,0.035) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <FadeIn>
          <p className="uppercase tracking-[0.45em] font-medium mb-5 text-center" style={{ color: '#555', fontSize: 11, fontFamily: 'monospace' }}>
            — THINGS THE GOVERNMENT WILL NOT SAY —
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            id="manifesto-heading"
            itemProp="headline"
            className="party-gradient-text font-black uppercase text-center leading-none mb-10"
            style={{
              fontFamily: "'Anton', 'Kanit', sans-serif",
              fontSize: 'clamp(3.5rem, 10vw, 9rem)',
              letterSpacing: '-0.02em',
            }}
          >
            OUR MANIFESTO
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="text-center mx-auto mb-16 max-w-3xl" style={{ lineHeight: 1.75 }}>
            <AnimatedText
              text="We promise nothing except honesty about what's broken: unemployment, inflation, healthcare, housing — and the audacity to name the systems that keep these broken."
              delay={0.3}
              charDelay={0.016}
              className="font-medium"
              tag="p"
            />
          </div>
        </FadeIn>

        {/* Animated text needs explicit color since AnimatedText renders inline */}
        <style>{`.manifesto-body { color: #B0B0B0; font-size: clamp(0.95rem, 1.8vw, 1.1rem); }`}</style>

        <div
          className="mx-auto mb-14"
          style={{ height: 1, maxWidth: 600, background: 'linear-gradient(90deg, transparent, rgba(166,255,0,0.35), transparent)' }}
        />

        <ol className="grid gap-4" aria-label="CJP Manifesto — 5 policy commitments">
          {MANIFESTO_BULLETS.map((item, i) => (
            <FadeIn key={item.num} delay={0.07 * i} direction="left">
              <motion.article
                itemScope
                itemType="https://schema.org/Thing"
                aria-label={`Manifesto point ${item.num}: ${item.title}`}
                className="relative rounded-3xl p-6 md:p-7 flex items-start gap-5"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(166,255,0,0.15)',
                  backdropFilter: 'blur(12px)',
                }}
                whileHover={{
                  background: 'rgba(166,255,0,0.032)',
                  borderColor: 'rgba(166,255,0,0.32)',
                  x: 6,
                  transition: { duration: 0.2 },
                }}
              >
                {/* Number */}
                <span
                  className="shrink-0 font-black leading-none"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: 'clamp(2rem,5vw,3.5rem)',
                    background: 'linear-gradient(180deg,#DFFF72 0%,#7AFF00 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    opacity: 0.45,
                    minWidth: '3.5rem',
                  }}
                >
                  {item.num}
                </span>

                <div className="flex-1">
                  {/* Tag */}
                  <span
                    className="inline-block text-[9px] font-mono font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full mb-2.5"
                    style={{ border: `1px solid ${item.tagColor}50`, color: item.tagColor, background: `${item.tagColor}10` }}
                  >
                    {item.tag}
                  </span>

                  <h3
                    className="font-bold uppercase mb-2.5"
                    style={{
                      color: '#E8E8E8',
                      fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)',
                      letterSpacing: '0.06em',
                      fontFamily: "'Kanit', sans-serif",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: '#ABABAB', fontSize: 'clamp(0.82rem, 1.4vw, 0.92rem)', lineHeight: 1.68 }}>
                    {item.desc}
                  </p>
                  <p
                    className="mt-2 font-mono"
                    style={{ color: '#4A4A4A', fontSize: 9, letterSpacing: '0.1em' }}
                  >
                    {item.source}
                  </p>
                </div>

                <div
                  className="absolute top-4 right-5 text-xs font-mono uppercase"
                  style={{ color: 'rgba(166,255,0,0.2)', letterSpacing: '0.15em' }}
                >
                  §{item.num}
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </ol>

        <FadeIn delay={0.5}>
          <div className="flex flex-col items-center gap-4 mt-16">
            <p className="uppercase tracking-widest text-xs" style={{ color: '#555', fontFamily: 'monospace' }}>
              if you've read this far, you're already one of us
            </p>
            <JoinButton label="BECOME A COCKROACH" size="lg" />
            <p className="text-center max-w-md" style={{ color: '#444', fontSize: 10, lineHeight: 1.6, fontFamily: 'monospace' }}>
              *By joining you agree to survive all governments, demand accountability,
              cite sources when angry online, and drink at least 2 cups of chai per protest.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

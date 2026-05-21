import { motion } from 'framer-motion'
import FadeIn from './ui/FadeIn'

const SERVICES = [
  {
    num: '01',
    title: 'Electoral Bond Management',
    tag: 'Finance',
    desc: 'Helping corporations legally route ₹16,518 crore to political parties through anonymous instruments — later struck down by the Supreme Court. Scheme archives available on request. Shell company setup optional.',
  },
  {
    num: '02',
    title: 'Opposition Investigation Services',
    tag: 'Legal',
    desc: 'Ensuring free and fair selective enforcement of CBI, ED, and Income Tax raids. Opposition raid rate 8x higher than ruling party. Premium package includes primetime media coordination at no extra charge.',
  },
  {
    num: '03',
    title: 'Inflation Narrative Engineering',
    tag: 'Media',
    desc: 'Reframing 8.7% food inflation as "price discovery" and ₹106/litre petrol as "global alignment." 24-hour news cycle management. Turning GDP growth numbers into frontpage headlines while farmer suicide data disappears.',
  },
  {
    num: '04',
    title: 'Infrastructure Deadline Extension',
    tag: 'Infrastructure',
    desc: 'Every project is on time when you control the timeline. Bullet train: originally 2023, now 2033. Smart Cities: 9 years, 6% done. Standard package includes 5 extensions. Parliamentary inquiries deflected at no extra cost.',
  },
  {
    num: '05',
    title: 'Digital Blackout Management',
    tag: 'Internet',
    desc: 'India has executed 116 internet shutdowns in 2023 — #1 globally for 6 consecutive years. Services offered: pre-election content blackouts, protest corridor management, and selective platform pressures. Results guaranteed.',
  },
]

export default function CorruptionServicesSection() {
  return (
    <section
      id="our-record"
      aria-labelledby="services-heading"
      itemScope
      itemType="https://schema.org/ItemList"
      className="relative overflow-hidden"
      style={{
        background: '#F3EAD8',
        borderRadius: '60px 60px 0 0',
        padding: 'clamp(3.5rem,7vw,6rem) clamp(1.25rem,5vw,3rem)',
        marginTop: '-2px',
      }}
    >
      {/* Subtle texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.02) 0px, rgba(0,0,0,0.02) 1px, transparent 1px, transparent 30px)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <FadeIn>
          <div className="mb-16">
            <p className="uppercase tracking-[0.4em] font-medium mb-4" style={{ color: '#9A8A78', fontSize: 11, fontFamily: 'monospace' }}>
              — REAL GOVERNANCE SERVICES (SATIRICAL) —
            </p>
            <h2
              id="services-heading"
              itemProp="name"
              className="font-black uppercase leading-none"
              style={{
                fontFamily: "'Anton', 'Kanit', sans-serif",
                color: '#0A0A0A',
                fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                letterSpacing: '-0.025em',
              }}
            >
              WHAT WE
              <br />
              SPECIALIZE IN
            </h2>
            <p className="mt-4 max-w-xl" style={{ color: '#5A4A3A', fontSize: 'clamp(0.9rem, 1.5vw, 1rem)', lineHeight: 1.65 }}>
              A satirical breakdown of the systems that keep India's structural problems intact — named, documented, and explained.
            </p>
          </div>
        </FadeIn>

        <ol aria-label="Satirical list of real governance systems" itemProp="itemListElement">
          {SERVICES.map((service, i) => (
            <FadeIn key={service.num} delay={i * 0.08} direction="none">
              <motion.li
                itemScope
                itemType="https://schema.org/ListItem"
                className="flex items-start gap-6 md:gap-10 py-8 md:py-10 group list-none"
                style={{ borderBottom: i < SERVICES.length - 1 ? '1px solid rgba(0,0,0,0.1)' : 'none' }}
                whileHover={{ x: 10 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              >
                {/* Number */}
                <span
                  className="shrink-0 font-black leading-none select-none"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                    color: 'rgba(0,0,0,0.1)',
                    minWidth: 'clamp(3rem,7vw,6rem)',
                    lineHeight: 1,
                    transition: 'color 0.22s ease',
                  }}
                >
                  <motion.span
                    style={{ display: 'block' }}
                    whileHover={{ color: '#C44900' }}
                  >
                    {service.num}
                  </motion.span>
                </span>

                <div className="flex-1 pt-1">
                  {/* Tag */}
                  <span
                    className="inline-block text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3"
                    style={{
                      border: '1px solid rgba(0,0,0,0.2)',
                      color: '#3A2A1A',
                      background: 'rgba(0,0,0,0.06)',
                    }}
                  >
                    {service.tag}
                  </span>

                  <h3
                    className="font-bold uppercase mb-3"
                    style={{
                      fontFamily: "'Kanit', sans-serif",
                      color: '#0A0A0A',
                      fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {service.title}
                  </h3>
                  <p style={{ color: '#4A3A2A', fontSize: 'clamp(0.85rem, 1.5vw, 0.98rem)', lineHeight: 1.7, maxWidth: 640 }}>
                    {service.desc}
                  </p>
                </div>

                <motion.span
                  className="shrink-0 self-center text-2xl select-none hidden md:block"
                  style={{ color: 'rgba(0,0,0,0.15)' }}
                  whileHover={{ x: 8, color: '#C44900' }}
                  transition={{ duration: 0.2 }}
                >
                  →
                </motion.span>
              </motion.li>
            </FadeIn>
          ))}
        </ol>

        {/* Bottom CTA */}
        <FadeIn delay={0.5}>
          <div
            className="mt-14 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 p-7"
            style={{ background: '#0A0A0A', boxShadow: '0 0 40px rgba(0,0,0,0.18)' }}
          >
            <div>
              <p className="font-black uppercase text-lg" style={{ color: '#E8E8E8', fontFamily: "'Anton', sans-serif" }}>
                ALL DATA IS CITED. ALL SATIRE IS BASED ON FACTS.
              </p>
              <p style={{ color: '#666', fontSize: 12, fontFamily: 'monospace', marginTop: 4 }}>
                unlike most government press releases
              </p>
            </div>
            <motion.a
              href="#manifesto"
              className="px-7 py-3.5 rounded-full font-bold uppercase tracking-widest text-sm text-black whitespace-nowrap"
              style={{ background: 'linear-gradient(120deg, #A6FF00 0%, #5AFF15 50%, #FFD84D 100%)', fontFamily: "'Kanit', sans-serif" }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(166,255,0,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              READ THE MANIFESTO
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
